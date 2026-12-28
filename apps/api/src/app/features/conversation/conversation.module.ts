import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { ConversationService } from "./conversation.service.js";
import { ConversationController } from "./conversation.controller.js";
import { Conversation, ConversationSchema } from "../../database/conversation.schema.js";
import { ConversationMessage, ConversationMessageSchema } from "../../database/conversation.message.schema.js";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Conversation.name,
                schema: ConversationSchema,
                waitForModelInit: true
            },
            {
                name: ConversationMessage.name,
                schema: ConversationMessageSchema,
                waitForModelInit: true
            },
        ])
    ],
    controllers: [ConversationController],
    providers: [ConversationService],
    exports: [ConversationService]
})
export class ConversationModule { }
