import { Controller, Get, Inject } from "@nestjs/common";

import { CustomService } from "./custom.service.js";
import { LoggerService } from "./logger.service.js";

@Controller()
export class CustomProviderController {
    constructor(
        @Inject(CustomService) private readonly customProvider: CustomService,
        @Inject("SAMPLE_VALUE") private readonly value: string,
        @Inject(LoggerService) private readonly loggerService: LoggerService,
    ) { }

    @Get("use-class")
    public provider() {
        return this.customProvider.getData();
    }

    @Get("use-value")
    public useValue() {
        return this.value;
    }

    @Get("use-existing")
    public useExisting() {
        return this.loggerService.getData();
    }
}
