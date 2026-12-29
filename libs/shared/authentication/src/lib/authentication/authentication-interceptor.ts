import { HttpErrorResponse, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { catchError, switchMap, tap, throwError } from "rxjs";
import { AuthenticationService } from "./authentication.service";

export function authenticationInterceptor(request: HttpRequest<unknown>, next: HttpHandlerFn) {
    const authentication = inject(AuthenticationService);
    const withAccessToken = (request: HttpRequest<unknown>) => {
        const accessToken = authentication.accessToken();

        return accessToken ? request.clone({
            setHeaders: {
                "Authorization": `Bearer ${accessToken}`,
            }
        }) : request;
    };

    return next(withAccessToken(request)).pipe(
        catchError((response) => {
            console.error("error interceptor");
            if (response instanceof HttpErrorResponse && response.status !== 401 || request.url.includes("/auth/")) {
                return throwError(() => response);
            }

            console.log("refreshToken");
            return authentication.refreshToken()
                .pipe(
                    catchError((response) => {
                        console.log("refresh token response", response);

                        return throwError(() => response);
                    }),
                    switchMap(() => next(withAccessToken(request)))
                );
        }),
        tap(() => {
            console.log("request done");
        })
    );
}