import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { Connection } from "mongoose";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { SandboxModule } from "./sandbox/sandbox.module";
import { ChatModule } from "./chat/chat.module";
import { RouterModule } from "@nestjs/core";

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
