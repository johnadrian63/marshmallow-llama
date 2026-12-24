import { Module } from "@nestjs/common";
import { PipeController } from "./pipe.controller.js";

@Module({
    controllers: [
        PipeController
    ]
})
export class PipeModule { }