import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { Country, CountryDocument } from "./entities/country.schema.js";
import { CreateCountryRequestDto } from "./dto/create-country-request.dto.js";

@Injectable()
export class CountryService {
    constructor(
        @InjectModel(Country.name) private readonly model: Model<CountryDocument>
    ) { }

    public async create(params: CreateCountryRequestDto) {
        const result = await this.model.create(params);

        return result;
    }
}