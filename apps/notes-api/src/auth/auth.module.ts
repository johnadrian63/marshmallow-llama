import { Module } from '@nestjs/common';

import { JwtAuth } from "./jwt-auth.provider.js";
import { AuthController } from "./auth.controller.js";
import { UsersModule } from "../users/users.module.js";
import { CredentialsService } from "./credentials.service.js";
import { DrizzleRefreshTokenStore } from "./drizzle-refresh-token.store.js";

@Module({
    imports: [
        UsersModule
    ],
    controllers: [
        AuthController
    ],
    providers: [
        JwtAuth,
        CredentialsService,
        DrizzleRefreshTokenStore
    ],
})
export class AuthModule { }
