import { Module } from "@nestjs/common";
import { RequestResponseController } from "./request.response.controller.js";

@Module({
    controllers: [
        RequestResponseController,
    ]
})
export class RequestResponseModule { }