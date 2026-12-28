import { execFileSync } from "node:child_process";

// const SWAGGER_JSON_URL = "https://swagger-openapi-generator-poc.vercel.app/api-json";
const SWAGGER_JSON_URL = "http://localhost:3000/api-json";
const OUTPUT_DIRECTORY = "../../libs/shared/contracts/src";

try {

    if (!SWAGGER_JSON_URL) {
        throw new Error("Swagger JSON URL is not provided.");
    }

    execFileSync("npx", [
        "openapi-generator-cli",
        "generate",
        "-i",
        SWAGGER_JSON_URL,
        "-g",
        "typescript-angular",
        "-o",
        OUTPUT_DIRECTORY,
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