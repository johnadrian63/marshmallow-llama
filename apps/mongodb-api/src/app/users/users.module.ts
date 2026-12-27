import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { MeController } from "./me.controller.js";
import { UsersRepository } from "./users.repository.js";
import { User, UserSchema } from "../../database/user.schema.js";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: User.name,
                schema: UserSchema,
                waitForModelInit: true,
            }
        ])
    ],
    controllers: [
        MeController
    ],
    providers: [UsersRepository],
    exports: [UsersRepository],
})
export class UsersModule { }