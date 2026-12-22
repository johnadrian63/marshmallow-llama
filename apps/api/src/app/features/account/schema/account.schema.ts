import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type AccountDocument = HydratedDocument<Account>;

@Schema()
export class Account {
    @Prop({ type: String })
    public id!: string;

    @Prop({ type: String })
    public fullName!: string;

    @Prop({ type: String })
    public email!: string;

    @Prop({ type: String })
    public password!: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);