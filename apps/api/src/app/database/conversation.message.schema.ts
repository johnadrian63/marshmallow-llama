import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";


export type MessageRole = "user" | "assistant" | "system";
export type MessageStatus = "streaming" | "complete" | "stopped" | "error";

export type ConversationMessageDocument = HydratedDocument<ConversationMessage>;

@Schema({ timestamps: true, versionKey: false })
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

    @Prop({ type: String })
    public thinking!: string;

    // @Prop({ type: String, enum: ["streaming", "complete", "stopped", "error"], required: true })
    // public messStatus!: MessageStatus;

    @Prop({ type: String })
    public errorMessage!: string;

    @Prop({ type: String })
    public aiModel!: string;

    public createdAt!: Date;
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
