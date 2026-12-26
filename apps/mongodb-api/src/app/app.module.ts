import { Module, StandardSchemaValidationPipe } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_PIPE } from "@nestjs/core";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthenticationModule } from "@nestjs/authentication";
import { Connection } from "mongoose";

import { Env, envSchema } from "../config.js";
import { AuthModule } from "./auth/auth.module.js";
import { AppController } from "./app.controller.js";
import { UsersModule } from "./users/users.module.js";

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
        AuthModule,
        UsersModule,
    ],
    controllers: [AppController],
    providers: [
        {
            provide: APP_PIPE,
            useClass: StandardSchemaValidationPipe,
        },
    ],
})
export class AppModule { }
