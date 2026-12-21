import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
} from "@nestjs/common";
import { CreateAccountDto } from "./schema/account.dto.js";

@Controller("accounts")
export class AccountController {
    // constructor(private readonly accountService: AccountService) { }

    @Post()
    create(@Body() createAccountDto: CreateAccountDto) {
        // return this.accountService.create(createAccountDto);
    }

    @Get()
    findAll() {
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
