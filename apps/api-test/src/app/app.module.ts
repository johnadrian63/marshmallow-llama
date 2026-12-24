import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { RouterModule } from "@nestjs/core";

import { AppService } from "./app.service.js";
import { PipeModule } from "./pipe/pipe.module.js";
import { AppController } from "./app.controller.js";
import { GuardModule } from "./guard/guard.module.js";
import { LoggerMiddleware } from "./middleware/logger.middleware.js";
import { InterceptorModule } from "./interceptor/interceptor.module.js";
import { CustomProviderModule } from "./custom-provider/custom.provider.module.js";
import { ExceptionFilterModule } from "./exception-filter/exception.filter.module.js";
import { RequestResponseModule } from "./request-response/request.response.module.js";
import { CustomDecoratorModule } from "./custom-decorator/custom.decorator.module.js";
import { MyMailModule } from "./my-mail/my.mail.module.js";

@Module({
    imports: [
        RequestResponseModule,
        ExceptionFilterModule,
        PipeModule,
        GuardModule,
        InterceptorModule,
        CustomDecoratorModule,
        CustomProviderModule,
        MyMailModule,
        RouterModule.register([
            {
                path: "request-response",
                module: RequestResponseModule,
            },
            {
                path: "exception-filter",
                module: ExceptionFilterModule
            },
            {
                path: "pipe",
                module: PipeModule
            },
            {
                path: "guard",
                module: GuardModule,
            },
            {
                path: "interceptor",
                module: InterceptorModule,
            },
            {
                path: "custom-decorator",
                module: CustomDecoratorModule,
            },
            {
                path: "custom-provider",
                module: CustomProviderModule,
            },
            {
                path: "my-mail",
                module: MyMailModule,
            },
        ])
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(LoggerMiddleware)
            .forRoutes("query");
    }
}
