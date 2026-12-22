import { Controller, Post, Req } from "@nestjs/common";
import type { Request } from "express";

import { PetService } from "./pet.service.js";
import { PetDto } from "./schema/pet.dto.js";
import { ApiOkResponse } from "@nestjs/swagger";

@Controller("pet")
export class PetController {
    constructor(private readonly petService: PetService) { }

    @Post()
    @ApiOkResponse({ type: PetDto })
    public async postPet(@Req() request: Request) {
        const result = await this.petService.create(request.body);

        return result;
    }
}
