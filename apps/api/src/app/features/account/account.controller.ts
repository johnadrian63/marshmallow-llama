import {
    // Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
} from "@nestjs/common";
import { ApiBody, ApiTags } from "@nestjs/swagger";

import { CreateAccountDto } from "./schema/account.dto.js";

@ApiTags("Accounts")
@Controller()
export class AccountController {
    // constructor(private readonly accountService: AccountService) { }

    @ApiBody({
        type: CreateAccountDto
    })
    @Post()
    create() {
        // return this.accountService.create(createAccountDto);
    }

    @Get()
    findAll() {
        return "This is account endpointssss";
        // return this.accountService.findAll();
    }

    @Get(":id")
    findOne(@Param("id") id: string) {
        // return this.accountService.findOne(id);
    }

    @Delete(":id")
    remove(@Param("id") id: string) {
        // return this.accountService.remove(id);
    }
}
