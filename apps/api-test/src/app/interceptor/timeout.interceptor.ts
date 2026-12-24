import { CallHandler, ExecutionContext, Injectable, NestInterceptor, RequestTimeoutException } from "@nestjs/common";
import { catchError, Observable, throwError, timeout, TimeoutError } from "rxjs";

@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
    public intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        console.log("timeout interceptor.");
        return next.handle()
            .pipe(
                timeout(5000),
                catchError((error) => {
                    if (error instanceof TimeoutError) {
                        return throwError(() => new RequestTimeoutException());
                    }

                    return throwError(() => error);
                })
            );
    }
}