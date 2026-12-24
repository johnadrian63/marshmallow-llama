import { Body, Controller, Post, UsePipes } from "@nestjs/common";

import { ZodValidationPipe } from "./custom/zod.validation.pipe.js";
import { CreateAccountPipe } from "./zod/account/create.account.pipe.js";
import { createUserSchema, type CreateUserDto } from "./schema/create.user.dto.js";
import { type CreateAccountDto, createAccountSchema } from "./zod/account/create.account.schema.js";

@Controller("zod")
export class PipeZodController {
    @Post()
    public zodValidation(@Body(new ZodValidationPipe(createUserSchema)) param: CreateUserDto) {
        return "ZodValidationPipe";
    }

    @Post("account")
    @UsePipes(new CreateAccountPipe(createAccountSchema))
    public validator(@Body() param: CreateAccountDto) {
        return param;
    }
}