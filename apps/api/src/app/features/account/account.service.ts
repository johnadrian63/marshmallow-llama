import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { CreateAccountDto } from "./schema/create.account.dto.js";
import { Account } from "./schema/account.schema.js";

@Injectable()
export class AccountService {
    constructor(
        @InjectModel(Account.name) private readonly accountModel: Model<Account>
    ) { }

    public createAccount(input: CreateAccountDto): Promise<Account> {
        const request = new this.accountModel(input);

        return request.save();
    }

    public getUsers(): Promise<Account[]> {
        return this.accountModel.find().exec();
    }
}