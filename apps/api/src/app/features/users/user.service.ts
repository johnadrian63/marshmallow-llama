import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { UserResponseDto } from "./dto/user-response.dto.js";
import { toUser, User, UserDocument } from "./entities/user.schema.js";
import { UserUpdateRequestDto } from "./dto/user-update-request.dto.js";

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private readonly model: Model<UserDocument>,
    ) { }

    public async updateProfile(userId: string, input: UserUpdateRequestDto): Promise<UserResponseDto> {
        const result = await this.model.findByIdAndUpdate(userId, {
            ...input
        }, {
            returnDocument: "after"
        });

        if (!result) {
            throw new NotFoundException("User not found");
        }

        return toUser(result);
    }

    public async updatePassword(userId: string, passwordHash: string): Promise<void> { }
}