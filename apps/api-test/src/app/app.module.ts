import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { RouterModule } from "@nestjs/core";

import { AppService } from "./app.service.js";
import { AppController } from "./app.controller.js";
import { LoggerMiddleware } from "./middleware/logger.middleware.js";
import { ExceptionFilterModule } from "./exception-filter/exception.filter.module.js";
import { RequestResponseModule } from "./request-response/request.response.module.js";

@Module({
    imports: [
        RequestResponseModule,
        ExceptionFilterModule,
        RouterModule.register([
            {
                path: "request-response",
                module: RequestResponseModule,
            },
            {
                path: "exception-filter",
                module: ExceptionFilterModule
            },
        ])
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(LoggerMiddleware)
            .forRoutes("query");
    }
}
