import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type AccountDocument = HydratedDocument<Account>;

@Schema({
    timestamps: {
        createdAt: true,
    },
    toJSON: {
        versionKey: false,
        virtuals: true
    }
})
export class Account {
    @Prop({ type: String, required: true })
    public fullName!: string;

    @Prop({ type: String, required: true })
    public email!: string;

    @Prop({ type: String, required: true })
    public address!: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);