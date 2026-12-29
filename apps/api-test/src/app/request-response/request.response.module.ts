import { Module } from "@nestjs/common";
import { RequestResponseController } from "./request.response.controller.js";
import { IdGeneratorModule } from "../shared/id-generator/id.generator.module.js";

@Module({
    imports: [
        IdGeneratorModule.register({ prefix: "RR" })
    ],
    controllers: [
        RequestResponseController,
    ]
})
export class RequestResponseModule { }