const { NxAppRspackPlugin } = require('@nx/rspack/app-plugin');
const { BannerPlugin } = require('@rspack/core');
const { join } = require('path');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
    target: 'node',
    output: {
        path: join(__dirname, '../../dist/apps/api'),
        module: true,
        chunkFormat: 'module',
    },
    experiments: {
        outputModule: true,
    },
    externalsType: 'module',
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
        // Injects `require` into ESM scope so any CommonJS helper or CJS dependency works inside main.js
        new BannerPlugin({
            banner: `import { createRequire as __createRequire } from 'node:module'; const require = __createRequire(import.meta.url);`,
            raw: true,
            entryOnly: true,
        }),
        {
            apply(compiler) {
                // Override NxAppRspackPlugin's default CommonJS library output
                compiler.options.output.library = { type: 'module' };
                compiler.options.externalsType = 'module';

                compiler.hooks.compilation.tap('StripTypesFromPackageJson', (compilation) => {
                    compilation.hooks.processAssets.tap(
                        {
                            name: 'StripTypesFromPackageJson',
                            stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE,
                        },
                        (assets) => {
                            const pkgAsset = assets['package.json'];
                            if (!pkgAsset) return;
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
                    );
                });
            },
        },
    ],
};