import { DynamicModule, Module } from "@nestjs/common";

import { IdGeneratorService } from "./id.generator.service.js";

interface IdGeneratorModuleOptions {
    prefix: string;
}

@Module({
    providers: [IdGeneratorService],
    exports: [IdGeneratorService],
})
export class IdGeneratorModule {
    public static register(options: IdGeneratorModuleOptions): DynamicModule {
        return {
            module: IdGeneratorModule,
            providers: [
                {
                    provide: "PREFIX",
                    useValue: options.prefix
                },
                IdGeneratorService
            ],
            exports: [IdGeneratorService]
        };
    }
}
