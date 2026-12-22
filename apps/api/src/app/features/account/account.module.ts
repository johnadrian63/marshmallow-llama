import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { AccountService } from "./account.service.js";
import { AccountController } from "./account.controller.js";
import { Account, AccountSchema } from "./schema/account.schema.js";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Account.name,
                schema: AccountSchema,
                waitForModelInit: true
            }
        ])
    ],
    controllers: [AccountController],
    providers: [AccountService],
    exports: [AccountService],
})
export class AccountModule { }
