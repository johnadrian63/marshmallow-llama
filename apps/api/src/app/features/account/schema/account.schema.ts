import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type AccountDocument = HydratedDocument<Account>;

@Schema({ timestamps: { createdAt: true, updatedAt: true } })
export class Account {
    @Prop({ type: Types.ObjectId })
    public id!: Types.ObjectId;

    @Prop({ type: String })
    public fullName!: string;

    @Prop({ type: String, required: true, unique: true, trim: true, lowercase: true, index: true })
    public email!: string;

    @Prop({ type: String })
    public password!: string;

    createdAt!: Date;
    updatedAt!: Date;
}

export const AccountSchema = SchemaFactory.createForClass(Account);

AccountSchema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret) => {
        const { password, __v, _id, ...rest } = ret;
        rest.id = _id;

        return {
            ...rest
        };
    }
});