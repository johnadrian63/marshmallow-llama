import { Controller, HttpException, HttpStatus, Post, UseFilters } from "@nestjs/common";

import { CustomHttpException } from "./custom/custom.http.exception.js";
import { HttpExceptionFilter } from "./filter/http.exception.filter.js";

@Controller()
@UseFilters(HttpExceptionFilter) // Note: can pass a class instance or just the class
export class ExceptionFilterController {
    @Post("response-string")
    public responseString() {
        throw new HttpException("exception filter test", HttpStatus.CONFLICT);
    }

    @Post("response-object")
    public responseObject() {
        throw new HttpException({
            message: [
                {
                    keys: [
                        "ERROR_EMAIL_INVALID",
                        "ERROR_PHONE_INVALID",
                    ]
                }
            ]
        }, HttpStatus.CONFLICT);
    }

    @Post("log-cause")
    public logCause() {
        try {
            throw new Error("invalid data format.");
        } catch (error) {
            throw new HttpException({
                status: HttpStatus.FORBIDDEN,
                error: "invalid data.",
            }, HttpStatus.FORBIDDEN, {
                cause: error
            });
        }
    }

    @Post("custom-http-exception")
    public customHttpException() {
        throw new CustomHttpException();
    }
}
