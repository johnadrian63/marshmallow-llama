import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { PetService } from "./pet/pet.service.js";
import { PetController } from "./pet/pet.controller.js";
import { Pet, PetSchema } from "./pet/schema/pet.schema.js";
import { TestExceptionFilterController } from "./test.exception.controller.js";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Pet.name,
                schema: PetSchema
            }
        ])
    ],
    controllers: [
        PetController,
        TestExceptionFilterController
    ],
    providers: [
        PetService
    ]
})
export class SandboxModule { }