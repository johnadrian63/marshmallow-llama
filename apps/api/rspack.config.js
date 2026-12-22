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
                // 1. Runs AFTER NxAppRspackPlugin finishes setting CommonJS defaults
                compiler.hooks.afterPlugins.tap('ForceEsmOutput', () => {
                    compiler.options.experiments = {
                        ...compiler.options.experiments,
                        outputModule: true,
                    };
                    compiler.options.output.module = true;
                    compiler.options.output.chunkFormat = 'module';
                    compiler.options.output.library = { type: 'module' };
                    compiler.options.externalsType = 'module';
                });

                // 2. Prepends createRequire to line 1 of main.js AND sets "type": "module" in package.json
                compiler.hooks.compilation.tap('FixEsmBundleAndPkg', (compilation) => {
                    compilation.hooks.processAssets.tap(
                        {
                            name: 'FixEsmBundleAndPkg',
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