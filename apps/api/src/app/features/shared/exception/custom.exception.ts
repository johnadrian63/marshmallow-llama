import { HttpException, HttpStatus } from "@nestjs/common";

export class CustomException extends HttpException {
    constructor() {
        super("hello", HttpStatus.BAD_REQUEST);
    }
}