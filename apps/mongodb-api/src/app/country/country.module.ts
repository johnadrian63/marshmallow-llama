import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { CountryService } from "./country.service.js";
import { CountryController } from "./country.controller.js";
import { Country, CountrySchema } from "./entities/country.schema.js";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Country.name,
                schema: CountrySchema,
                waitForModelInit: true,
            }
        ])
    ],
    controllers: [
        CountryController
    ],
    providers: [
        CountryService
    ]
})
export class CountryModule { }