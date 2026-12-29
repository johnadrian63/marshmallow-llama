import { Controller, Get, UseInterceptors } from "@nestjs/common";

import { LoggingInterceptor } from "./logging.interceptor.js";
import { TimeoutInterceptor } from "./timeout.interceptor.js";

@Controller()
export class InterceptorController {
    @Get()
    @UseInterceptors(LoggingInterceptor)
    getInterceptor(): { message: string; } {
        return { message: "Interceptor controller is working" };
    }

    @Get("timeout")
    @UseInterceptors(TimeoutInterceptor)
    public timeInterceptor() {
        return "This is timeout interceptor.";
    }
}
