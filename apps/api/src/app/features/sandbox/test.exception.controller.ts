import { Controller, Post, UseFilters } from "@nestjs/common";
import { Public } from "@nestjs/authentication";

import { HttpExceptionFilter } from "@org/shared/nestjs-common/filters";
import { CustomException } from "../shared/exception/custom.exception.js";

@Public()
@Controller("exception")
export class TestExceptionFilterController {
    @UseFilters(HttpExceptionFilter)
    @Post("with-filter")
    public withFilter(): void {
        throw new CustomException();
    }

    @Post("without-filter")
    public withoutFilter(): void {
        throw new CustomException();
    }
}
