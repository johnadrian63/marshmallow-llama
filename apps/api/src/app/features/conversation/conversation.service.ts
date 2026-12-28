import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { CreateConversationDto } from "./dto/create.conversation.dto.js";
import { Conversation, ConversationDocument } from "../../database/conversation.schema.js";

@Injectable()
export class ConversationService {
    constructor(
        @InjectModel(Conversation.name) private readonly model: Model<ConversationDocument>
    ) { }

    public async create(userId: string, input: CreateConversationDto): Promise<ConversationDocument> {
        return await this.model.create({
            user: userId,
            ...input
        });
    }

    public async findAll(userId: string): Promise<any> {
        return await this.model.find({
            user: userId,
        }).populate("user");
    }
}