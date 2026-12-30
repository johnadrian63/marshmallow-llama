import { Module } from "@nestjs/common";

import { AccountsController } from "./accounts.controller.js";
import { MongooseModule } from "@nestjs/mongoose";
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
    ]
})
export class AccountsModule { }