import { Controller, Inject, Post, Req } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import type { Request } from "express";

import { PetService } from "./pet.service.js";
import { PetDto } from "./schema/pet.dto.js";

@ApiTags("Pets")
@Controller("pet")
export class PetController {
    constructor(
        @Inject(PetService) private readonly petService: PetService
    ) { }

    @Post()
    @ApiOkResponse({ type: PetDto })
    public async postPet(@Req() request: Request) {
        const result = await this.petService.create(request.body);

        return result;
    }
}
