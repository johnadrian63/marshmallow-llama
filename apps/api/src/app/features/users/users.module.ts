import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { UsersService } from "./user.service.js";
import { UsersRepository } from "./users.repository.js";
import { UsersController } from "./users.controller.js";
import { User, UserSchema } from "./entities/user.schema.js";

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
        UsersController
    ],
    providers: [
        UsersRepository,
        UsersService,
    ],
    exports: [
        UsersRepository,
        UsersService,
    ],
})
export class UsersModule { }