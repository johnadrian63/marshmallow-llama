import { CurrentUser } from "@nestjs/authentication";
import { Controller, Get } from "@nestjs/common";

import { type TUser } from "./user.js";

@Controller("me")
export class MeController {
    @Get()
    public me(@CurrentUser() user: TUser) {
        return user;
    }
}
