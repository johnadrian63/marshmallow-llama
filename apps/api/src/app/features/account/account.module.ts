import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { AccountController } from "./account.controller.js";
import { Account, AccountSchema } from "./schema/account.schema.js";
// import { AccountService } from "./account.service";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Account.name,
                schema: AccountSchema
            }
        ])
    ],
    controllers: [AccountController],
    // providers: [AccountService],
    // exports: [AccountService],
})
export class AccountModule { }
