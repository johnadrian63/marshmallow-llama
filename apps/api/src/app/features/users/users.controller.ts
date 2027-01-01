import { CurrentUser, TokenService } from "@nestjs/authentication";
import { Body, Controller, Get, Inject, Patch, UseFilters } from "@nestjs/common";
import { ApiBody, ApiNoContentResponse, ApiOkResponse } from "@nestjs/swagger";
import { HttpExceptionFilter } from "@org/shared/nestjs-common/filters";
import { DataValidationPipe } from "@org/libs/shared/nestjs-common/pipes";

import { type TUser } from "./user.js";
import { UsersService } from "./user.service.js";
import { UserResponseDto } from "./dto/user-response.dto.js";
import { UpdateUserRequestDto, UpdateUserRequestSchema } from "./dto/update-user-request.dto.js";
import { updateUserPasswordRequestSchema, UpdateUserPasswordRequestDto } from "./dto/update-user-password-request.dto.js";

@Controller("users")
export class UsersController {
    constructor(
        @Inject(UsersService) private readonly usersService: UsersService,
        @Inject(TokenService) private readonly tokenService: TokenService,
    ) { }

    @Get("me")
    @ApiOkResponse({ type: UserResponseDto })
    public me(@CurrentUser() user: TUser) {
        return user;
    }

    @Patch("me")
    @ApiBody({ type: UpdateUserRequestDto })
    @ApiOkResponse({ type: UserResponseDto })
    public async updateProfile(@CurrentUser("id") userId: string, @Body(new DataValidationPipe(UpdateUserRequestSchema)) body: UpdateUserRequestDto) {
        const result = await this.usersService.updateProfile(userId, body);

        return result;
    }

    @Patch("me/password")
    @ApiBody({ type: UpdateUserPasswordRequestDto })
    @ApiNoContentResponse()
    @UseFilters(HttpExceptionFilter)
    public async updatePassword(
        @CurrentUser("id") userId: string,
        @Body(new DataValidationPipe(updateUserPasswordRequestSchema)) body: UpdateUserPasswordRequestDto
    ) {
        await this.usersService.updatePassword(userId, body);
        await this.tokenService.revokeAll(userId);
    }
}
