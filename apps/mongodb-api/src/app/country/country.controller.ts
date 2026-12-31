import { Body, Controller, Inject, Post } from "@nestjs/common";
import { DataValidationPipe } from "@org/libs/shared/nestjs-common/pipes";
import { Public } from "@nestjs/authentication";

import { CountryService } from "./country.service.js";
import { CreateCountryRequestDto, createCountryRequestSchema } from "./dto/create-country-request.dto.js";

@Public()
@Controller("country")
export class CountryController {
    constructor(
        @Inject(CountryService) private readonly countryService: CountryService
    ) { }

    @Post()
    public async createCountry(@Body(new DataValidationPipe(createCountryRequestSchema)) body: CreateCountryRequestDto) {
        const result = await this.countryService.create(body);

        return result;
    }
}