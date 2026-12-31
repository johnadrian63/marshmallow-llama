import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { Account, AccountDocument } from "./entities/account.schema.js";
import { CreateAccountRequestDto } from "./dto/create-account-request.dto.js";
import { UpdateAccountRequestDto } from "./dto/update-account-request.dto.js";
import { serialize } from "node:v8";
import { email } from "zod";

@Injectable()
export class AccountService {
    constructor(
        @InjectModel(Account.name) private readonly model: Model<AccountDocument>
    ) { }

    public async createAccount(params: CreateAccountRequestDto): Promise<any> {
        const result = await this.model.create(params);

        return result;
    }

    public async updateAccount(id: string, params: UpdateAccountRequestDto): Promise<any> {
        const result = await this.model.findOneAndUpdate({ _id: id }, params, {
            returnDocument: "after"
        });

        return result;
    }

    public async findAll(): Promise<Account[]> {
        const result = await this.model.find().lean().exec();
        const result2 = await this.model.find();


        console.log("lean", serialize(result).length);
        console.log("find", serialize(result2).length);

        return result;
    }

    public async findById(id: string): Promise<Account | null> {
        const result = await this.model.findById(id).select("-__v")
            .populate("country", "-__v")
            .lean();

        return result;
    }
}