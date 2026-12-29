import { Module } from '@nestjs/common';
import { MongooseModule } from "@nestjs/mongoose";

import { JwtAuth } from "./jwt-auth.provider.js";
import { AuthController } from "./auth.controller.js";
import { UsersModule } from "../users/users.module.js";
import { CredentialsService } from "./credentials.service.js";
import { AuthRefreshTokenStore } from "./auth-refresh-token.store.js";
import { RefreshTokens, RefreshTokensSchema } from "../../database/refresh.token.schema.js";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: RefreshTokens.name,
                schema: RefreshTokensSchema,
                waitForModelInit: true,
            }
        ]),
        UsersModule,
    ],
    controllers: [
        AuthController,
    ],
    providers: [
        JwtAuth,
        CredentialsService,
        AuthRefreshTokenStore,
    ],
})
export class AuthModule { }
