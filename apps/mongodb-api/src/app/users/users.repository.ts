import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { TUser } from "./user.js";
import { User, UserDocument } from "../../database/user.schema.js";

export interface UserCredentials {
    user: TUser;
    passwordHash: string;
}

@Injectable()
export class UsersRepository {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<UserDocument>
    ) { }

    public async create(email: string, passwordHash: string): Promise<TUser> {
        const result = await this.userModel.create({
            email: normalize(email),
            passwordHash
        });

        return toUser(result);
    }

    public async findById(id: string): Promise<TUser | null> {
        const result = await this.userModel.findById(id).lean();

        return result ? toUser(result) : null;
    }

    public async findCredentials(email: string): Promise<UserCredentials | null> {
        const row = await this.userModel.findOne({ email }).lean();

        return row ? { user: toUser(row), passwordHash: row?.passwordHash, } : null;
    }

    public async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
        await this.userModel.findByIdAndUpdate(id, { passwordHash });
    }
}

const normalize = (email: string) => email.trim().normalize("NFC").toLocaleLowerCase();
const toUser = ({ _id, email, createdAt }: UserDocument): TUser => {
    return {
        id: _id.toString(),
        email,
        createdAt,
    };
};