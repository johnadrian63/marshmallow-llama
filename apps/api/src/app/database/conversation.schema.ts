import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type ConversationDocument = HydratedDocument<Conversation>;

@Schema({ timestamps: true, versionKey: false })
export class Conversation {
    @Prop({ type: Types.ObjectId, ref: "User", required: true })
    public user!: string;

    @Prop({ type: String, required: true, default: "New chat", maxLength: 200 })
    public title!: string;

    @Prop({ type: String, required: false })
    public aiModel?: string | undefined;

    public createdAt!: Date;
    public updatedAt!: Date;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);

ConversationSchema.index({ userId: 1, updatedAt: -1 })
    .set("toJSON", {
        transform: (_doc, ret) => {
            const { _id, ...rest } = ret;

            return {
                id: _id.toString(),
                ...rest
            };
        }
    });
