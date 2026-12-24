import { Module } from "@nestjs/common";
import { CustomDecoratorController } from "./custom.decorator.controller.js";

@Module({
    controllers: [
        CustomDecoratorController
    ]
})
export class CustomDecoratorModule { }
