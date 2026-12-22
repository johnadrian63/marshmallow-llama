import { Module } from "@nestjs/common";

import { AuthController } from "./auth.controller.js";
import { AccountModule } from "../account/account.module.js";

@Module({
    imports: [
        AccountModule
    ],
    controllers: [AuthController],
})
export class AuthModule { }
