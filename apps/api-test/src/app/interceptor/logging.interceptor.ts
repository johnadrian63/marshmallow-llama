import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { map, Observable, tap } from "rxjs";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    public intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        console.log("Before...");

        const now = Date.now();
        return next.handle()
            .pipe(
                map((response) => {
                    console.log(response);
                    response.user = "John Adrian tan";
                    return response;
                }),
                tap(() => {
                    console.log(`After ... ${Date.now() - now}ms.`);
                })
            );
    }
}