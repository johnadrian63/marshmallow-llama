import {
    Controller,
    Delete,
    Get,
    Inject,
    Param,
    Post,
    Req,
} from "@nestjs/common";
import { ApiBody, ApiTags } from "@nestjs/swagger";
import type { Request } from "express";

import { AccountService } from "./account.service.js";
import { CreateAccountDto } from "./schema/create.account.dto.js";

@ApiTags("Accounts")
@Controller()
export class AccountController {
    constructor(
        @Inject(AccountService) private readonly accountService: AccountService
    ) { }

    @ApiBody({
        type: CreateAccountDto
    })
    @Post()
    create(@Req() request: Request<null, null, CreateAccountDto>) {
        return this.accountService.createAccount(request.body);
    }

    @Get()
    findAll() {
        return this.accountService.getUsers();
    }

    @Get(":userId")
    findOne(@Param("userId") userId: string) {

        return userId;
        // return this.accountService.findOne(id);
    }

    @Delete(":id")
    remove(@Param("id") id: string) {
        // return this.accountService.remove(id);
    }
}
