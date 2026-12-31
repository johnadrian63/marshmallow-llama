import { Public } from "@nestjs/authentication";
import { Body, ConflictException, Controller, Get, Inject, InternalServerErrorException, Param, Post, Put } from "@nestjs/common";

import { DataValidationPipe } from "@org/libs/shared/nestjs-common/pipes";
import { CreateAccountRequestDto, createAccountRequestSchema } from "./dto/create-account-request.dto.js";
import { AccountService } from "./accounts.service.js";
import { UpdateAccountRequestDto, updateAccountRequestSchema } from "./dto/update-account-request.dto.js";
@Public()
@Controller("account")
export class AccountsController {
    constructor(
        @Inject(AccountService) private readonly accountService: AccountService
    ) { }

    @Post()
    public async createAccount(@Body(new DataValidationPipe(createAccountRequestSchema)) body: CreateAccountRequestDto) {
        try {

            const result = await this.accountService.createAccount(body);

            return result;
        } catch (error: any) {
            if (error.code === 11000) {
                throw new ConflictException("Email is already is registered.");
            }

            throw new InternalServerErrorException(error);
        }
    }

    @Put(":id")
    public async updateAccount(@Param("id") id: string, @Body(new DataValidationPipe(updateAccountRequestSchema)) body: UpdateAccountRequestDto) {
        try {
            const result = await this.accountService.updateAccount(id, body);

            return result;
        } catch (error: any) {
            console.log(error);
            if (error.code === 11000) {
                throw new ConflictException("Email is already is registered.");
            }

            throw new InternalServerErrorException(error);
        }
    }

    @Get()
    public async listAccount() {
        const result = await this.accountService.findAll();

        return result;
    }

    @Get(":id")
    public async view(@Param("id") id: string) {
        const result = await this.accountService.findById(id);

        return result;
    }
}