import { Controller, Get } from "@nestjs/common";
import { CurrentUser } from "@nestjs/authentication";

import { type User } from "./user.js";

@Controller("me")
export class MeController {
    @Get()
    public me(@CurrentUser() user: User) {
        return user;
    }
}