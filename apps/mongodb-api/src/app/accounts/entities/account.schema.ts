import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type AccountDocument = HydratedDocument<Account>;

@Schema({
    timestamps: {
        createdAt: true,
    },
    toJSON: {
        virtuals: true
    },
    strictQuery: true
})
export class Account {
    @Prop({ type: String, required: true })
    public fullName!: string;

    @Prop({ type: String, required: true })
    public email!: string;

    @Prop({ type: Types.ObjectId, ref: "Country", required: true })
    public country!: string;

    @Prop({ type: String, required: true })
    public password!: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);

AccountSchema.set("toJSON", {
    transform: (_doc, ret) => {
        const { _id, __v, ...rest } = ret;

        return {
            id: _id.toString(),
            ...rest
        };
    }
});
