import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;

@Schema({
    toJSON: {
        versionKey: false,
        virtuals: true,
    },
    timestamps: {
        createdAt: true,
    },
})
export class User {
    @Prop({ type: String, required: true, trim: true, })
    public fullName!: string;

    @Prop({ type: String, required: true, unique: true, trim: true, lowercase: true })
    public email!: string;

    @Prop({ type: String })
    public profilePhotoUrl!: string;

    @Prop({ type: String, required: true })
    public passwordHash!: string;

    public createdAt!: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.set("toJSON", {
    transform: (_doc, ret) => {
        const { passwordHash, __v, _id, ...rest } = ret;

        return {
            id: _id.toString(),
            ...rest
        };
    }
});
