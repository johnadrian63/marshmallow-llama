import { execFileSync } from "node:child_process";

export function generator(swaggerJsonUrl: string, outputDirectory: string) {
    try {
        if (!swaggerJsonUrl) {
            throw new Error("Swagger JSON URL is not provided.");
        }

        execFileSync("npx", [
            "openapi-generator-cli",
            "generate",
            "-i",
            swaggerJsonUrl,
            "-g",
            "typescript-angular",
            "-o",
            outputDirectory,
            "--global-property=models",
            "--model-package=lib",
            "--model-name-prefix",
            "I",
        ], {
            stdio: "inherit",
            shell: true
        });
    } catch (error) {
        console.log(error);
    }
}