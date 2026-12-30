import { Module } from "@nestjs/common";

import { AIController } from "./ai.controller.js";

@Module({
    controllers: [
        AIController
    ],
})
export class AIModule { }