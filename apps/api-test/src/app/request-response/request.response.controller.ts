import { Body, Controller, Get, Post, Query } from "@nestjs/common";

import { CreateDataDto } from "./dto/create.data.dto.js";
import { PaginationDataDto } from "./dto/pagination.data.dto.js";

@Controller()
export class RequestResponseController {
    @Post()
    public create(@Body() data: CreateDataDto) {
        return data;
    }

    @Get("query")
    public query(@Query() query: PaginationDataDto) {
        return query;
    }
}
