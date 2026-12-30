import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { Account, AccountDocument } from "./entities/account.schema.js";
import { CreateAccountRequestDto } from "./dto/create-account-request.dto.js";

@Injectable()
export class AccountService {
    constructor(
        @InjectModel(Account.name) private readonly model: Model<AccountDocument>
    ) { }

    public async createAccount(params: CreateAccountRequestDto): Promise<any> {
        const result = await this.model.create(params);

        return result;
    }
}