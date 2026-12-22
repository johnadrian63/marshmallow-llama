import {
    Controller,
    Get,
    Inject,
    Param,
    Post,
    Req,
} from "@nestjs/common";
import { ApiBody, ApiTags } from "@nestjs/swagger";
import type { Request } from "express";

import { AccountService } from "../account/account.service.js";
import { CreateAccountDto } from "../account/schema/create.account.dto.js";

@ApiTags("Auth")
@Controller()
export class AuthController {
    constructor(
        @Inject(AccountService) private readonly accountService: AccountService
    ) { }

    @ApiBody({
        type: CreateAccountDto
    })
    @Post("register")
    create(@Req() request: Request<null, null, CreateAccountDto>) {
        return this.accountService.createAccount(request.body);
    }

    @Get(":userId")
    findOne(@Param("userId") userId: string) {

        return userId;
        // return this.accountService.findOne(id);
    }

}
