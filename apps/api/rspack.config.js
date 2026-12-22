const { NxAppRspackPlugin } = require('@nx/rspack/app-plugin');
const { join } = require('path');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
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
        // Hooks into compilation.hooks.processAssets (Rspack-compatible)
        {
            apply(compiler) {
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