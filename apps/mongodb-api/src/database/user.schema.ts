import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;

@Schema({
    timestamps: {
        createdAt: true,
    },
})
export class User {
    @Prop({ type: String })
    public email!: string;

    @Prop({ type: String })
    public passwordHash!: string;

    public createdAt!: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret) => {
        const { passwordHash, __v, _id, ...rest } = ret;

        return {
            id: _id.toString(),
            ...rest
        };
    }
});