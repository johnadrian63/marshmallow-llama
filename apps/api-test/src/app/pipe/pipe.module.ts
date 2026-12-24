import { Module } from "@nestjs/common";

import { PipeController } from "./pipe.controller.js";
import { PipeZodController } from "./pipe.zod.controller.js";

@Module({
    controllers: [
        PipeController,
        PipeZodController
    ]
})
export class PipeModule { }