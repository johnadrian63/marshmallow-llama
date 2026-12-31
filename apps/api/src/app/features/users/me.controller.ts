import { CurrentUser } from "@nestjs/authentication";
import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse } from "@nestjs/swagger";

import { type TUser } from "./user.js";
import { UserResponseDto } from "./user.dto.js";

@Controller("me")
export class MeController {
    @Get()
    @ApiOkResponse({ type: UserResponseDto })
    public me(@CurrentUser() user: TUser) {
        return user;
    }
}
