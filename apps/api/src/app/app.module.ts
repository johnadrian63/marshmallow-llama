import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { RouterModule } from "@nestjs/core";
import { Connection } from "mongoose";

import { AppService } from "./app.service.js";
import { AppController } from "./app.controller.js";
import { ChatModule } from "./features/chat/chat.module.js";
import { AuthModule } from "./features/auth/auth.module.js";
import { SandboxModule } from "./features/sandbox/sandbox.module.js";
import { AccountModule } from "./features/account/account.module.js";

@Module({
    imports: [
        ConfigModule.forRoot({
            envFilePath: ".env",
        }),
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService) => {
                return {
                    uri: configService.get<string>("MONGODB_URI"),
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
        ChatModule,
        AccountModule,
        SandboxModule,
        AuthModule,
        RouterModule.register([
            {
                path: "chat",
                module: ChatModule,
            },
            {
                path: "account",
                module: AccountModule,
            },
            {
                path: "auth",
                module: AuthModule,
            },
            {
                path: "sandbox",
                module: SandboxModule,
            },
        ])
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
