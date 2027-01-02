import { inject } from "@angular/core";
import { ResolveFn } from "@angular/router";
import { UserResponseDto } from "@org/shared/contracts";

import { AuthenticationService } from "./authentication.service";

export const currentUserResolver: ResolveFn<UserResponseDto | null> = () => {
    const auth = inject(AuthenticationService);

    return auth.loadCurrentUser();
};