import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { RouterModule } from "@nestjs/core";
import { Connection } from "mongoose";

import { AppService } from "./app.service";
import { AppController } from "./app.controller";
import { ChatModule } from "./features/chat/chat.module";
import { SandboxModule } from "./features/sandbox/sandbox.module";
import { AccountModule } from "./features/account/account.module";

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
                path: "sandbox",
                module: SandboxModule,
            },
        ])
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
