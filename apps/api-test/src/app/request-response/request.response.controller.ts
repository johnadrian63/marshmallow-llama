import { Body, Controller, Get, Inject, Param, Post, Query } from "@nestjs/common";

import { CreateDataDto } from "./dto/create.data.dto.js";
import { PaginationDataDto } from "./dto/pagination.data.dto.js";
import { IdGeneratorService } from "../shared/id-generator/id.generator.service.js";

@Controller()
export class RequestResponseController {
    constructor(
        @Inject(IdGeneratorService) private readonly idGeneratorService: IdGeneratorService
    ) { }

    @Post()
    public create(@Body() data: CreateDataDto) {
        return data;
    }

    @Get("query")
    public query(@Query() query: PaginationDataDto) {
        return query;
    }

    @Get("path/:id")
    public pathParam(@Param("id") id: string) {
        return `${this.idGeneratorService.generateId()}_${id}`;
    }
}
