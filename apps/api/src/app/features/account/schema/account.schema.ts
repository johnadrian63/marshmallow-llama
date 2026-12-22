import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type AccountDocument = HydratedDocument<Account>;

@Schema()
export class Account {
    @Prop()
    public id!: string;

    @Prop()
    public fullName!: string;

    @Prop()
    public email!: string;

    @Prop()
    public password!: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);