import { CanActivateFn, Router } from "@angular/router";
import { inject } from "@angular/core";
import { catchError, map, of, throwError } from "rxjs";

import { AuthenticationService } from "./authentication.service";

export const authenticationGuard: CanActivateFn = () => {
    const authentication = inject(AuthenticationService);
    const router = inject(Router);

    if (authentication.accessToken()) {
        return of(true);
    }

    return authentication.refreshToken()
        .pipe(
            map(() => {
                return true;
            }),
            catchError((response) => {
                router.navigateByUrl("/auth/login");

                return throwError(() => response);
            })
        );
};