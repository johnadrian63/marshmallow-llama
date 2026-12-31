import { generator } from "../generator.ts";

const SWAGGER_JSON_URL = "http://localhost:3000/api-json";
const OUTPUT_DIRECTORY = "../../libs/shared/contracts/src";

generator(SWAGGER_JSON_URL, OUTPUT_DIRECTORY);