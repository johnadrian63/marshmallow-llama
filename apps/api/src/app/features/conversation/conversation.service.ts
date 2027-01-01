import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { UserDocument } from "../users/entities/user.schema.js";
import { CreateConversationDto } from "./dto/create-conversation.dto.js";
import { ConversationResponseDto } from "./dto/conversation-response.dto.js";
import { CreateConversationMessageDto } from "./dto/create-conversation.message.dto.js";
import { Conversation, ConversationDocument, toConversation } from "./entities/conversation.schema.js";
import { ConversationMessage, ConversationMessageDocument } from "./entities/conversation.message.schema.js";

@Injectable()
export class ConversationService {
    constructor(
        @InjectModel(Conversation.name) private readonly conversationModel: Model<ConversationDocument>,
        @InjectModel(ConversationMessage.name) private readonly conversationMessageModel: Model<ConversationMessageDocument>,
    ) { }

    public async create(userId: string, input: CreateConversationDto): Promise<ConversationResponseDto> {
        const result = await this.conversationModel.create({
            user: userId,
            ...input
        });

        const conversation = await result.populate<{ user: UserDocument; }>("user");

        return toConversation(conversation);
    }

    public async createMessage(userId: string, conversationId: string, input: CreateConversationMessageDto): Promise<any> {
        try {
            return await this.conversationMessageModel.create({
                user: userId,
                conversation: conversationId,
                ...input
            });
        } catch (errorResponse: any) {
            if (errorResponse.code === 11000) {
                throw new ConflictException("Duplicate sequence");
            }

            throw errorResponse;
        }
    }

    public async getMessages(userId: string, conversationId: string): Promise<any> {
        return await this.conversationMessageModel.find({
            conversation: conversationId,
            user: userId,
        });
    }

    public async getUserConversation(conversationId: string, userId: string): Promise<ConversationResponseDto> {
        const result = await this.conversationModel.findOne({
            _id: conversationId,
            user: userId,
        });

        if (!result) {
            throw new NotFoundException("Conversation not found");
        }

        const conversation = await result.populate<{ user: UserDocument; }>("user");

        return toConversation(conversation);
    }

    public async getConversations(userId: string): Promise<ConversationResponseDto[]> {
        const result = await this.conversationModel.find({
            user: userId,
        }).populate<{ user: UserDocument; }>("user").exec();

        return result.map((conversation) => toConversation(conversation));
    }
}