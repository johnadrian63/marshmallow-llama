import { HttpException, HttpStatus } from "@nestjs/common";

export class CustomHttpException extends HttpException {
    constructor() {
        super("Custom HTTP exception", HttpStatus.AMBIGUOUS);
    }
}