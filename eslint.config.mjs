import nx from "@nx/eslint-plugin";

const eslintConfig = [
    ...nx.configs["flat/base"],
    ...nx.configs["flat/typescript"],
    ...nx.configs["flat/javascript"],
    {
        ignores: ["**/dist", "**/out-tsc", "**/vitest.config.*.timestamp*"],
    },
    {
        files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
        rules: {
            "@nx/enforce-module-boundaries": [
                "error",
                {
                    enforceBuildableLibDependency: true,
                    allow: ["^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$"],
                    depConstraints: [
                        {
                            sourceTag: "type:app",
                            onlyDependOnLibsWithTags: [
                                "type:util",
                                "type:feature",
                                "type:ui",
                            ],
                        },
                        {
                            sourceTag: "type:util",
                            onlyDependOnLibsWithTags: ["type:util", "type:ui"],
                        },
                        {
                            sourceTag: "type:feature",
                            onlyDependOnLibsWithTags: ["type:ui", "type:util"],
                        },
                        {
                            sourceTag: "type:ui",
                            onlyDependOnLibsWithTags: ["type:ui", "type:util"],
                        },
                        // Angular platform
                        {
                            sourceTag: "platform:angular",
                            onlyDependOnLibsWithTags: ["platform:angular"],
                        },

                        // NestJS platform
                        {
                            sourceTag: "platform:nestjs",
                            onlyDependOnLibsWithTags: ["platform:nestjs"],
                        },
                        // Frontend: Main scope
                        {
                            sourceTag: "scope:main",
                            onlyDependOnLibsWithTags: [
                                "scope:main",
                                "scope:shared",
                            ],
                        },
                        // Frontend: Sandbox scope
                        {
                            sourceTag: "scope:sandbox",
                            onlyDependOnLibsWithTags: [
                                "scope:sandbox",
                                "scope:shared",
                            ],
                        },
                        // Backend: API scope
                        {
                            sourceTag: "scope:api",
                            onlyDependOnLibsWithTags: [
                                "scope:api",
                                "scope:shared",
                            ],
                        },
                        // Backend: MongoDB-API scope
                        {
                            sourceTag: "scope:mongodb-api",
                            onlyDependOnLibsWithTags: [
                                "scope:mongodb-api",
                                "scope:shared",
                            ],
                        },
                        // Shared scope
                        {
                            sourceTag: "scope:shared",
                            onlyDependOnLibsWithTags: ["scope:shared"],
                        },
                    ],
                },
            ],
        },
    },
    {
        files: [
            "**/*.ts",
            "**/*.tsx",
            "**/*.cts",
            "**/*.mts",
            "**/*.js",
            "**/*.jsx",
            "**/*.cjs",
            "**/*.mjs",
        ],
        // Override or add rules here
        rules: {
            "@typescript-eslint/no-inferrable-types": "off",
        },
    },
];

export default eslintConfig;
