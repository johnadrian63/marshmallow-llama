import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { AccountService } from "./accounts.service.js";
import { AccountsController } from "./accounts.controller.js";
import { Account, AccountSchema } from "./entities/account.schema.js";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Account.name,
                schema: AccountSchema,
                waitForModelInit: true,
            }
        ])
    ],
    controllers: [
        AccountsController
    ],
    providers: [
        AccountService
    ]
})
export class AccountsModule { }