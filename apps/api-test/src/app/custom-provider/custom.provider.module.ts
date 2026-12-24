import { Module } from "@nestjs/common";

import { CustomService } from "./custom.service.js";
import { LoggerService } from "./logger.service.js";
import { CustomTest1Service } from "./custom.test1.service.js";
import { GoogleLoggerService } from "./google.logger.service.js";
import { CustomProviderController } from "./custom.provider.controller.js";

@Module({
    controllers: [
        CustomProviderController,
    ],
    providers: [
        {
            provide: CustomService,
            useClass: CustomTest1Service
        },
        {
            provide: "SAMPLE_VALUE",
            useValue: "Hello world"
        },
        GoogleLoggerService,
        {
            provide: LoggerService,
            useExisting: GoogleLoggerService
        }
    ],
})
export class CustomProviderModule { }
