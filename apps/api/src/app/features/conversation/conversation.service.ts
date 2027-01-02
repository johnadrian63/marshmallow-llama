import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { UserDocument } from "../users/entities/user.schema.js";
import { CreateConversationDto } from "./dto/create-conversation.dto.js";
import { ConversationResponseDto } from "./dto/conversation-response.dto.js";
import { CreateConversationMessageDto } from "./dto/create-conversation.message.dto.js";
import { ConversationMessageResponseDto } from "./dto/conversation-message-response.dto.js";
import { ConversationMessage, ConversationMessageDocument, toConversationMessage } from "./entities/conversation.message.schema.js";
import { Conversation, ConversationDocument, PopulatedConversationDocument, toConversation } from "./entities/conversation.schema.js";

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

    public async createMessage(userId: string, conversationId: string, input: CreateConversationMessageDto): Promise<ConversationMessageResponseDto> {
        try {
            const messages = await this.conversationMessageModel.find({
                user: userId,
                conversation: conversationId,
            }).select("sequence").sort({ sequence: -1 });

            const lastSequence = messages?.length ? messages[0].sequence + 1 : 1;

            const createdUser = await this.conversationMessageModel.create({
                user: userId,
                role: "user",
                conversation: conversationId,
                content: input.content,
                thinking: "",
                aiModel: input.aiModel,
                sequence: lastSequence,
                messStatus: "complete"
            });

            const latestUser = await this.conversationMessageModel.create({
                user: userId,
                role: "assistant",
                conversation: conversationId,
                thinking: "",
                content: "",
                sequence: createdUser.sequence + 1,
                messStatus: "streaming"
            });

            const s = await latestUser.populate<{ user: UserDocument; conversation: PopulatedConversationDocument; }>([
                { path: "user" },
                {
                    path: "conversation",
                    populate: {
                        path: "user"
                    }
                },
            ]);

            return toConversationMessage(s);
        } catch (errorResponse: any) {
            if (errorResponse.code === 11000) {
                throw new ConflictException("Duplicate sequence");
            }

            throw errorResponse;
        }
    }

    public async getMessages(userId: string, conversationId: string): Promise<ConversationMessageResponseDto[]> {
        const result = await this.conversationMessageModel.find({
            conversation: conversationId,
            user: userId,
        }).populate<{ user: UserDocument, conversation: PopulatedConversationDocument; }>([
            { path: "user" },
            {
                path: "conversation",
                populate: {
                    path: "user"
                }
            },
        ]).exec();

        return result.map((conversation) => toConversationMessage(conversation));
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