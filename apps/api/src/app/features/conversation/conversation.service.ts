import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { CreateConversationDto } from "./dto/create.conversation.dto.js";
import { CreateConversationMessageDto } from "./dto/create.conversation.message.dto.js";
import { Conversation, ConversationDocument } from "../../database/conversation.schema.js";
import { ConversationMessage, ConversationMessageDocument } from "../../database/conversation.message.schema.js";

@Injectable()
export class ConversationService {
    constructor(
        @InjectModel(Conversation.name) private readonly conversationModel: Model<ConversationDocument>,
        @InjectModel(ConversationMessage.name) private readonly conversationMessageModel: Model<ConversationMessageDocument>,
    ) { }

    public async create(userId: string, input: CreateConversationDto): Promise<ConversationDocument> {
        return await this.conversationModel.create({
            user: userId,
            ...input
        });
    }

    public async createMessage(userId: string, conversationId: string, input: CreateConversationMessageDto): Promise<any> {
        return await this.conversationMessageModel.create({
            user: userId,
            conversation: conversationId,
            ...input
        });
    }

    public async getMessages(userId: string, conversationId: string): Promise<any> {
        return await this.conversationMessageModel.find({
            conversation: conversationId,
            user: userId,
        });
    }

    public async findAll(userId: string): Promise<any> {
        return await this.conversationModel.find({
            user: userId,
        }).populate("user");
    }
}