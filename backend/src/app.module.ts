import { Module } from "@nestjs/common";
import { RouterModule } from "@nestjs/core";
import { MongooseModule } from "@nestjs/mongoose";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { Connection } from "mongoose";

import { AppService } from "./app.service.js";
import { ChatModule } from "./chat/chat.module.js";
import { AppController } from "./app.controller.js";
import { SandboxModule } from "./sandbox/sandbox.module.js";

@Module({
    imports: [
        ConfigModule.forRoot({
            envFilePath: ".env"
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
        SandboxModule,
        RouterModule.register([
            {
                path: "chat",
                module: ChatModule,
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

console.log(process.env.DB_CONNECTION_STRING);