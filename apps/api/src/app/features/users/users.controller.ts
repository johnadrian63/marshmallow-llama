import { CurrentUser } from "@nestjs/authentication";
import { Body, Controller, Get, Inject, Patch } from "@nestjs/common";
import { ApiBody, ApiOkResponse } from "@nestjs/swagger";
import { DataValidationPipe } from "@org/libs/shared/nestjs-common/pipes";

import { type TUser } from "./user.js";
import { UsersService } from "./user.service.js";
import { UserResponseDto } from "./dto/user-response.dto.js";
import { UserUpdateRequestDto, userUpdateRequestSchema } from "./dto/user-update-request.dto.js";

@Controller("users")
export class UsersController {
    constructor(
        @Inject(UsersService) private readonly usersService: UsersService,
    ) { }

    @Get("me")
    @ApiOkResponse({ type: UserResponseDto })
    public me(@CurrentUser() user: TUser) {
        return user;
    }

    @Patch("me")
    @ApiBody({ type: UserUpdateRequestDto })
    @ApiOkResponse({ type: UserResponseDto })
    public async updateProfile(@CurrentUser("id") userId: string, @Body(new DataValidationPipe(userUpdateRequestSchema)) body: UserUpdateRequestDto) {
        const result = await this.usersService.updateProfile(userId, body);

        return result;
    }
}
