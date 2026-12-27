import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Inject } from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import type { Request, Response } from "express";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    constructor(
        @Inject(HttpAdapterHost) private readonly httpAdapterHost: HttpAdapterHost,
    ) { }

    public catch(exception: HttpException, host: ArgumentsHost) {
        const { httpAdapter } = this.httpAdapterHost;
        const context = host.switchToHttp();
        const request = context.getRequest<Request>();
        const response = context.getResponse<Response>();
        const status = exception.getStatus();
        const exceptionResponse = exception.getResponse();
        const body = typeof exceptionResponse === "string" ? { message: exceptionResponse } : (exceptionResponse as Record<string, any>);

        httpAdapter.reply(
            response,
            {
                statusCode: status,
                timetamp: new Date().toString(),
                path: request.url,
                errors: body.errors ?? (Array.isArray(body.message) ? body.message : [body.message]),

            },
            status,
        );
    }

    // public extractErrors(exception: HttpException): string[] {
    //     const response = exception.getResponse();
    //     if (typeof response === "string") {
    //         return [response];
    //     }

    //     const body = exceptionResponse === "string" ? { message: exceptionResponse } : (exceptionResponse as Record<string, any>);

    //     if () {}
    // }
}