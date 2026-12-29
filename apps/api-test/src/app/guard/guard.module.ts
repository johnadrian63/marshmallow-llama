import { Module } from "@nestjs/common";

import { GuardController } from "./guard.controller.js";

@Module({
    controllers: [GuardController],
})
export class GuardModule { }
