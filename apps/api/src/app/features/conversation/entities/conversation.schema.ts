import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

import { UserDocument } from "../../users/entities/user.schema.js";
import { ConversationResponseDto } from "../dto/conversation-response.dto.js";

export type ConversationDocument = HydratedDocument<Conversation>;

@Schema({ timestamps: true, versionKey: false })
export class Conversation {
    @Prop({ type: Types.ObjectId, ref: "User", required: true })
    public user!: string;

    @Prop({ type: String, required: true, default: "New chat", maxLength: 200 })
    public title!: string;

    @Prop({ type: String, required: true })
    public aiModel!: string;

    @Prop({ type: Number, required: true, default: 2 })
    public messageCount!: number;

    public createdAt!: Date;
    public updatedAt!: Date;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);

ConversationSchema.index({ user: 1, updatedAt: -1 })
    .set("toJSON", {
        transform: (_doc, ret) => {
            const { _id, ...rest } = ret;

            return {
                id: _id.toString(),
                ...rest
            };
        }
    });

export type PopulatedConversationDocument = Omit<ConversationDocument, "user"> & { user: UserDocument; };

export const toConversation = (conversation: PopulatedConversationDocument): ConversationResponseDto => {
    console.log("FSDFSDF", conversation.user);
    return {
        id: conversation.id,
        user: {
            id: conversation.user.id,
            fullName: conversation.user.fullName,
            email: conversation.user.email,
            profilePhotoUrl: conversation.user.profilePhotoUrl,
            createdAt: conversation.user.createdAt.toISOString(),
        },
        title: conversation.title,
        aiModel: conversation.aiModel,
        createdAt: conversation.createdAt.toISOString(),
        updatedAt: conversation.updatedAt.toISOString(),
    };
};