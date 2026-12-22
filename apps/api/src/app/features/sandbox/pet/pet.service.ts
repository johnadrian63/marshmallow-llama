import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { Pet } from "./schema/pet.schema.js";
import { PetDto } from "./schema/pet.dto.js";

@Injectable()
export class PetService {
    constructor(
        @InjectModel(Pet.name) private petModel: Model<Pet>,
    ) { }

    public async create(params: PetDto): Promise<Pet> {
        const result = new this.petModel(params);

        return result.save();
    }
}