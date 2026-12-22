const { NxAppRspackPlugin } = require("@nx/rspack/app-plugin");
const { join } = require("path");

const isProd = process.env.NODE_ENV === "production";

module.exports = {
    output: {
        path: join(__dirname, "../../dist/apps/api"),
    },
    plugins: [
        new NxAppRspackPlugin({
            target: "node",
            compiler: "swc",
            main: "./src/main.ts",
            tsConfig: "./tsconfig.app.json",
            assets: ["./src/assets"],
            optimization: isProd,
            outputHashing: "none",
            generatePackageJson: isProd,
        }),
    ],
    module: {
        rules: [
            {
                test: /\.ts$/,
                exclude: /node_modules/,
                loader: "builtin:swc-loader",
                options: {
                    jsc: {
                        parser: {
                            syntax: "typescript",
                            decorators: true,
                            dynamicImport: true,
                        },
                        transform: {
                            legacyDecorator: true,
                            decoratorMetadata: true,
                        },
                        keepClassNames: true,
                    },
                },
            },
        ],
    },
};