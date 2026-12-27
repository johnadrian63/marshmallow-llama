import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, SchemaTypes } from "mongoose";

export type RefreshTokensDocument = HydratedDocument<RefreshTokens>;

@Schema({
    versionKey: false,
})
export class RefreshTokens {
    @Prop({ type: String, required: true })
    public _id!: string;

    @Prop({ type: String, required: true, index: true, })
    public familyId!: string;

    @Prop({ type: String, required: true, index: true, })
    public userId!: string;

    @Prop({ type: Date, required: true, })
    public createdAt!: Date;

    @Prop({ type: Date, required: true, })
    public expiresAt!: Date;

    @Prop({ type: Date, required: true, index: true, })
    public familyExpiresAt!: Date;

    @Prop({ type: Date, })
    public usedAt!: Date;

    @Prop({ type: Boolean, required: true, default: false })
    public revoked!: boolean;

    @Prop({ type: SchemaTypes.Mixed })
    public claims!: Record<string, unknown>;
}

export const RefreshTokensSchema = SchemaFactory.createForClass(RefreshTokens);
