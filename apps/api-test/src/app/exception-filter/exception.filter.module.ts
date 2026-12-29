import { Module } from "@nestjs/common";
import { ExceptionFilterController } from "./exception.filter.controller.js";

@Module({
    controllers: [ExceptionFilterController]
})
export class ExceptionFilterModule { }