import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { PasswordHasher } from "@nestjs/authentication";
import { Model } from "mongoose";

import { UserResponseDto } from "./dto/user-response.dto.js";
import { toUser, User, UserDocument } from "./entities/user.schema.js";
import { UpdateUserRequestDto } from "./dto/update-user-request.dto.js";
import { UpdateUserPasswordRequestDto } from "./dto/update-user-password-request.dto.js";

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private readonly model: Model<UserDocument>,
        @Inject(PasswordHasher) private readonly passwordHasher: PasswordHasher,
    ) { }

    public async updateProfile(userId: string, input: UpdateUserRequestDto): Promise<UserResponseDto> {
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

    public async updatePassword(userId: string, input: UpdateUserPasswordRequestDto): Promise<void> {
        const result = await this.model.findById(userId);

        if (!result) {
            throw new NotFoundException("User not found");
        }

        const valid = await this.passwordHasher.verify(input.currentPassword, result?.passwordHash);

        if (!valid) {
            throw new BadRequestException("Current password is incorrect.");
        }

        result.passwordHash = await this.passwordHasher.hash(input.newPassword);

        await result.save();
    }
}