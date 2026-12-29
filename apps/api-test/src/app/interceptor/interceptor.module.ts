import { Module } from "@nestjs/common";

import { InterceptorController } from "./interceptor.controller.js";

@Module({
    controllers: [InterceptorController],
})
export class InterceptorModule { }
