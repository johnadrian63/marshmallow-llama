import { Body, Controller, Get, HttpStatus, Param, ParseIntPipe, ParseUUIDPipe, Post, Query, UseFilters } from "@nestjs/common";

import { ZodValidationPipe } from "./custom/zod.validation.pipe.js";
import { CustomValidationPipe } from "./custom/custom.validation.pipe.js";
import { type CreateUserDto, createUserSchema } from "./schema/create.user.dto.js";
import { HttpExceptionFilter } from "../exception-filter/filter/http.exception.filter.js";

@Controller()
export class PipeController {
    @Post("parse-int/:id")
    public parseInt(@Param("id", ParseIntPipe) id: number) {
        return `ParseIntPipe ${id}`;
    }

    @Post("parse-int-body-prop")
    public parseIntBodyProp(@Body("id", ParseIntPipe) id: number) {
        return `ParseIntPipe Body Property ${id}`;
    }

    @Post("custom-response")
    public customResponse(@Body("id", new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE })) id: number) {
        return `ParseIntPipe Body Property ${id}`;
    }

    @Get("parse-int-query-param")
    public parseIntQueryParam(@Query("page", ParseIntPipe) page: number) {
        return `ParseIntPipe Query Param ${page}`;
    }

    @Get("parse-uuid/:uuid")
    public parseUUID(@Param("uuid", ParseUUIDPipe) uuid: number) {
        return `ParseUUIDPipe Param ${uuid}`;
    }

    @Post("custom")
    @UseFilters(HttpExceptionFilter)
    public customPipe(@Body(new CustomValidationPipe()) data: any) {
        return "CustomValidationPipe";
    }

    @Post("zod")
    public zodValidation(@Body(new ZodValidationPipe(createUserSchema)) param: CreateUserDto) {
        return "ZodValidationPipe";
    }
}