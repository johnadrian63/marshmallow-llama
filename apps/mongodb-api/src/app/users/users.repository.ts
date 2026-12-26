import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { User, UserDocument } from "../../database/user.schema.js";
import { User as TUser } from "./user.js";
import { SignUpDto } from "../auth/auth.schema.js";

@Injectable()
export class UsersRepository {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<User>
    ) { }

    public async create(email: string, password: string): Promise<UserDocument> {
        const request = new this.userModel({
            email,
            passwordHash: password
        });

        return await request.save();
    }

    public async findById(id: string): Promise<UserDocument | null> {
        return await this.userModel.findById(id).exec();
    }

    public async findCredentials(email: string): Promise<{ user: TUser, passwordHash: string; } | null> {
        const row1 = await this.userModel.find({ email });
        const row = await this.userModel.findOne({ email });

        console.log(row1);
        if (!row) {
            return null;
        }

        const { passwordHash, ...user } = row;

        return { user, passwordHash };
    }

    public async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
        await this.userModel.findByIdAndUpdate(id, { passwordHash: passwordHash });
    }
}