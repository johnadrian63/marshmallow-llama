import { Public } from "@nestjs/authentication";
import { Body, Controller, Post } from "@nestjs/common";
import type { Request } from "express";

@Public()
@Controller("account")
export class AccountsController {

    @Post()
    public createAccount(@Body() body: Request) {

        return body;
    }
}