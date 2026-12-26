import { APP_GUARD, APP_PIPE } from "@nestjs/core";
import { DrizzleModule } from "@nestjs/drizzle";
import { createObserveModule } from "@nestjs/observe";
import { AuthenticationModule } from "@nestjs/authentication";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { Module, StandardSchemaValidationPipe } from "@nestjs/common";
import { minutes, ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { drizzle } from "drizzle-orm/node-postgres";
import { normalize } from "node:path";

import { Env, envSchema } from "../config.js";
import { AppController } from "./app.controller.js";
import { AuthModule } from "../auth/auth.module.js";
import { NotesModule } from "../notes/notes.module.js";
import { UsersModule } from "../users/users.module.js";
import { accountEmail } from "../auth/account-email.js";
import { HealthModule } from "../health/health.module.js";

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
        ThrottlerModule.forRoot([
            { name: "default", ttl: minutes(1), limit: 100 },
            {
                name: "account",
                ttl: minutes(15),
                limit: 5,
                skipIf: (context) => !accountEmail(context.switchToHttp().getRequest()),
                getTracker: (req) => `${accountEmail(req)}|${normalize(req.ip)}`,
            }
        ]),
        NotesModule,
        UsersModule,
        NotesModule,
        AuthModule,
        HealthModule,
    ],
    controllers: [AppController],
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
