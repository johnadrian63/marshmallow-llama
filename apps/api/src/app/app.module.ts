import { APP_PIPE, APP_GUARD, RouterModule } from "@nestjs/core";
import { MongooseModule } from "@nestjs/mongoose";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthenticationModule } from "@nestjs/authentication";
import { Module, StandardSchemaValidationPipe } from "@nestjs/common";
import { ThrottlerModule, minutes, normalizeIp, ThrottlerGuard } from "@nestjs/throttler";
import { Connection } from "mongoose";

import { envSchema, Env } from "../config.js";
import { AIModule } from "./features/ai/ai.module.js";
import { ChatModule } from "./features/chat/chat.module.js";
import { AuthModule } from "./features/auth/auth.module.js";
import { UsersModule } from "./features/users/users.module.js";
import { accountEmail } from "./features/auth/account-email.js";
import { SandboxModule } from "./features/sandbox/sandbox.module.js";
import { ConversationModule } from "./features/conversation/conversation.module.js";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            validationSchema: envSchema,
            envFilePath: ".env",
        }),
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService<Env, true>) => {
                return {
                    uri: configService.get("MONGODB_URI", { infer: true }),
                    waitForModelInit: true,
                    onConnectionCreate: (connection: Connection) => {
                        connection.on("connected", () => {
                            console.log("db connected.");
                        });

                        connection.on("open", () => {
                            console.log("db open.");
                        });

                        connection.on("error", () => {
                            console.log("db connection error.");
                        });
                    }
                };
            }
        }),
        AuthenticationModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService<Env, true>) => ({
                accessToken: {
                    key: config.get("JWT_SECRET"),
                    issuer: "mongodb-api",
                    audience: "mongodb-api",
                    ttl: "15m",
                },
                refreshToken: {
                    ttl: "30d",
                    absoluteTtl: "90d",
                }
            })
        }),
        ThrottlerModule.forRoot([
            {
                name: "default",
                ttl: minutes(1),
                limit: 100,
            },
            {
                name: "user",
                ttl: minutes(5),
                limit: 5,
                skipIf: (context) => !accountEmail(context.switchToHttp().getRequest()),
                getTracker: (req) => `${accountEmail(req)}|${normalizeIp(req.ip)}`,
            }
        ]),
        AuthModule,
        UsersModule,
        AIModule,
        ChatModule,
        ConversationModule,
        SandboxModule,
        RouterModule.register([
            {
                path: "sandbox",
                module: SandboxModule
            }
        ])
    ],
    providers: [
        {
            provide: APP_PIPE,
            useClass: StandardSchemaValidationPipe,
        },
        {
            provide: APP_GUARD,
            useClass: ThrottlerGuard,
        }
    ],
})
export class AppModule { }
