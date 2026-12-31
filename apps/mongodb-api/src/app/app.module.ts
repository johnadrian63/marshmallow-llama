import { APP_GUARD, APP_PIPE } from "@nestjs/core";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthenticationModule } from "@nestjs/authentication";
import { Module, StandardSchemaValidationPipe } from "@nestjs/common";
import { minutes, normalizeIp, ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { Connection } from "mongoose";
import { MongooseModule } from "@nestjs/mongoose";

import { Env, envSchema } from "../config.js";
import { AuthModule } from "./auth/auth.module.js";
import { UsersModule } from "./users/users.module.js";
import { accountEmail } from "./auth/account-email.js";
import { AccountsModule } from "./accounts/accounts.module.js";
import { CountryModule } from "./country/country.module.js";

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

                        connection.on("reconnected", () => {
                            console.log("db reconnected.");
                        });

                        connection.on("connecting", () => {
                            console.log("connecting to database..");
                        });

                        connection.on("open", () => {
                            console.log("db open.");
                        });

                        connection.on("error", () => {
                            console.log("db connection failed.");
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
        AccountsModule,
        CountryModule,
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
