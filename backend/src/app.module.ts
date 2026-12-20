import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { RouterModule } from "@nestjs/core";
import { Connection } from "mongoose";

import { AppService } from "./app.service.js";
import { ChatModule } from "./chat/chat.module.js";
import { AppController } from "./app.controller.js";

@Module({
    imports: [
        MongooseModule.forRoot("mongodb://localhost/marshmallow-llama", {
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
        }),
        ChatModule,

        RouterModule.register([
            {
                path: "chat",
                module: ChatModule,
            }
        ])
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
