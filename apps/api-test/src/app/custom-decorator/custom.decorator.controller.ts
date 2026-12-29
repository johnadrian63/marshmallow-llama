import { Controller, Get, UseInterceptors } from "@nestjs/common";

import { User } from "./custom.auth.decorator.js";
import { CustomAuthInterceptor } from "./custom.auth.interceptor.js";

@Controller()
@UseInterceptors(CustomAuthInterceptor)
export class CustomDecoratorController {
    @Get()
    getCustomDecorator1(@User() user: any): string {
        return user;
    }

    @Get("extract-property")
    getCustomDecorator2(@User("email") email: string): string {
        return email;
    }
}
