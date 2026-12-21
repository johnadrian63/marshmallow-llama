import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { RouterModule } from "@nestjs/core";
import { Connection } from "mongoose";

import { AppService } from "./app.service.js";
import { ChatModule } from "./chat/chat.module.js";
import { AppController } from "./app.controller.js";
import { SandboxModule } from "./sandbox/sandbox.module.js";

@Module({
    imports: [
        // MongooseModule.forRoot("mongodb://localhost/marshmallow-llama", {
        //     waitForModelInit: true,
        //     onConnectionCreate: (connection: Connection) => {
        //         connection.on("connected", () => {
        //             console.log("db connected.");
        //         });

        //         connection.on("open", () => {
        //             console.log("db open.");
        //         });

        //         connection.on("error", () => {
        //             console.log("db connection error.");
        //         });
        //     }
        // }),
        ChatModule,
        // SandboxModule,
        RouterModule.register([
            {
                path: "chat",
                module: ChatModule,
            },
            // {
            //     path: "sandbox",
            //     module: SandboxModule,
            // },
        ])
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
