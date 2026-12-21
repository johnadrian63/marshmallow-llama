import { Controller, Post, Req } from "@nestjs/common";
import type { Request } from "express";

import { PetService } from "./pet.service.js";

@Controller("pet")
export class PetController {
    constructor(private readonly petService: PetService) { }

    @Post()
    public async postPet(@Req() request: Request) {
        const result = await this.petService.create(request.body);

        return result;
    }
}
