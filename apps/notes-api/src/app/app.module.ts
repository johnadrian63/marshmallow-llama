import { APP_PIPE } from "@nestjs/core";
import { DrizzleModule } from "@nestjs/drizzle";
import { createObserveModule } from "@nestjs/observe";
import { AuthenticationModule } from "@nestjs/authentication";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { Module, StandardSchemaValidationPipe } from "@nestjs/common";
import { drizzle } from "drizzle-orm/node-postgres";

import { Env, envSchema } from "../config.js";
import { AppController } from "./app.controller.js";
import { NotesModule } from "../notes/notes.module.js";
import { UsersModule } from "../users/users.module.js";

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
    imports: [
        ObserveModule.forRoot({
            appKey: process.env.OBSERVE_APP_KEY ?? "",
            appSecret: process.env.OBSERVE_APP_SECRET ?? "",
            serviceId: "notes-api",
        }),
        ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
        DrizzleModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService<Env, true>) => ({
                drizzle,
                connection: config.get("DATABASE_URL", { infer: true })
            })
        }),
        AuthenticationModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService<Env, true>) => ({
                accessToken: {
                    key: config.get("JWT_SECRET"),
                    issuer: "notes-api",
                    audience: "notes-api",
                    ttl: "15m",
                },
                refreshToken: {
                    ttl: "30d",
                    absoluteTtl: "90d",
                }
            })
        }),
        NotesModule,
        UsersModule,
        NotesModule
    ],
    controllers: [AppController],
    providers: [
        {
            provide: APP_PIPE,
            useClass: StandardSchemaValidationPipe,
        }
    ],
})
export class AppModule { }
