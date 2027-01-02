import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { toUser, UserDocument } from "../../users/entities/user.schema.js";
import { PopulatedConversationDocument, toConversation } from "./conversation.schema.js";
import { ConversationMessageResponseDto } from "../dto/conversation-message-response.dto.js";


export type MessageRole = "user" | "assistant" | "system";
export type MessageStatus = "streaming" | "complete" | "stopped" | "error";

export type ConversationMessageDocument = HydratedDocument<ConversationMessage>;

@Schema({ timestamps: true })
export class ConversationMessage {
    @Prop({ type: Types.ObjectId, ref: "Conversation", required: true })
    public conversation!: string;

    @Prop({ type: Types.ObjectId, ref: "User", required: true })
    public user!: string;

    @Prop({ type: Number, required: true, default: "New chat", maxLength: 200 })
    public sequence!: number;

    @Prop({ type: String, enum: ["user", "assistant", "system"], required: true })
    public role!: MessageRole;

    @Prop({ type: String, default: "" })
    public content!: string;

    @Prop({ type: String, default: "" })
    public thinking!: string;

    @Prop({ type: String, enum: ["streaming", "complete", "stopped", "error"], required: true })
    public messStatus!: MessageStatus;

    @Prop({ type: String })
    public errorMessage!: string;

    @Prop({ type: String })
    public aiModel!: string;

    public createdAt!: Date;
    public updatedAt!: Date;
}

export const ConversationMessageSchema = SchemaFactory.createForClass(ConversationMessage);

ConversationMessageSchema.index({ conversation: 1, sequence: 1, }, { unique: true });
ConversationMessageSchema.index({ user: 1 })
    .set("toJSON", {
        transform: (_doc, ret) => {
            const { _id, ...rest } = ret;

            return {
                id: _id.toString(),
                ...rest
            };
        }
    });

export type PopulatedConversationMessageDocument = Omit<ConversationMessageDocument, "user" | "conversation"> & { user: UserDocument; } & { conversation: PopulatedConversationDocument; };

export const toConversationMessage = (message: PopulatedConversationMessageDocument): ConversationMessageResponseDto => {
    console.log(">>>", message);
    return {
        id: message._id.toString(),
        conversation: toConversation(message.conversation),
        user: toUser(message.user),
        sequence: message.sequence,
        role: message.role,
        thinking: message.thinking,
        content: message.content,
        messStatus: message.messStatus,
        aiModel: message.aiModel,
        errorMessage: message.errorMessage,
        createdAt: message.createdAt?.toISOString(),
        updatedAt: message.updatedAt?.toISOString(),
    };
};
