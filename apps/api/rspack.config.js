const { NxAppRspackPlugin } = require('@nx/rspack/app-plugin');
const { join } = require('path');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
    target: 'node',
    output: {
        path: join(__dirname, '../../dist/apps/api'),
    },
    plugins: [
        new NxAppRspackPlugin({
            target: 'node',
            compiler: 'swc',
            main: './src/main.ts',
            tsConfig: './tsconfig.app.json',
            assets: ['./src/assets'],
            optimization: false,
            outputHashing: 'none',
            generatePackageJson: isProd,
        }),
        {
            apply(compiler) {
                // 1. Force Rspack to emit native ESM (`import ... from "@nestjs/common"`)
                compiler.hooks.afterPlugins.tap('ForcePureEsm', () => {
                    compiler.options.experiments = {
                        ...compiler.options.experiments,
                        outputModule: true,
                    };
                    compiler.options.output.module = true;
                    compiler.options.output.chunkFormat = 'module';
                    compiler.options.output.library = { type: 'module' };
                    compiler.options.externalsType = 'module';

                    // Override NxAppRspackPlugin's `commonjs <pkg>` externals to `module <pkg>`
                    const origExternals = compiler.options.externals;
                    compiler.options.externals = [
                        async (ctx) => {
                            const runExternal = async (ext) => {
                                if (typeof ext === 'function') {
                                    return new Promise((resolve, reject) =>
                                        ext(ctx, (err, res) => (err ? reject(err) : resolve(res)))
                                    );
                                }
                                return ext;
                            };
                            const list = Array.isArray(origExternals) ? origExternals : [origExternals];
                            for (const ext of list) {
                                const res = await runExternal(ext);
                                if (typeof res === 'string') {
                                    // Convert "commonjs @nestjs/common" -> "module @nestjs/common"
                                    return res.replace(/^(commonjs2?|node-commonjs)\s+/, 'module ');
                                }
                                if (res) return res;
                            }
                        },
                    ];
                });

                // 2. Keep createRequire ONLY for internal CJS shims, and set "type": "module" in package.json
                compiler.hooks.compilation.tap('PatchEsmOutput', (compilation) => {
                    compilation.hooks.processAssets.tap(
                        {
                            name: 'PatchEsmOutput',
                            stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE,
                        },
                        (assets) => {
                            if (assets['main.js']) {
                                const original = assets['main.js'].source().toString();
                                const banner = `import { createRequire as __createRequire } from 'node:module';\nconst require = __createRequire(import.meta.url);\n`;
                                const patched = banner + original;
                                assets['main.js'] = {
                                    source: () => patched,
                                    size: () => patched.length,
                                };
                            }

                            const pkgAsset = assets['package.json'];
                            if (pkgAsset) {
                                const pkg = JSON.parse(pkgAsset.source().toString());
                                pkg.type = 'module';
                                for (const section of ['dependencies', 'devDependencies']) {
                                    if (!pkg[section]) continue;
                                    for (const dep of Object.keys(pkg[section])) {
                                        if (dep.startsWith('@types/')) delete pkg[section][dep];
                                    }
                                }
                                const updated = JSON.stringify(pkg, null, 2);
                                assets['package.json'] = {
                                    source: () => updated,
                                    size: () => updated.length,
                                };
                            }
                        }
                    );
                });
            },
        },
    ],
};