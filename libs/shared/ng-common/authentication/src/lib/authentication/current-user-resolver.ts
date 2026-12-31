import { inject } from "@angular/core";
import { ResolveFn } from "@angular/router";
import { IUserResponseDto } from "@org/shared/contracts";

import { AuthenticationService } from "./authentication.service";

export const currentUserResolver: ResolveFn<IUserResponseDto | null> = () => {
    const auth = inject(AuthenticationService);

    return auth.loadCurrentUser();
};