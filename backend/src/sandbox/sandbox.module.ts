import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { PetService } from "./pet/pet.service.js";
import { PetController } from "./pet/pet.controller.js";
import { Pet, PetSchema } from "./pet/model/pet.schema.js";

@Module({
    imports: [
        // MongooseModule.forFeature([
        //     {
        //         name: Pet.name,
        //         schema: PetSchema
        //     }
        // ])
    ],
    controllers: [
        PetController
    ],
    providers: [
        PetService
    ]
})
export class SandboxModule { }