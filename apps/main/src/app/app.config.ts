import {
    ApplicationConfig,
    provideBrowserGlobalErrorListeners,
} from "@angular/core";
import { provideRouter } from "@angular/router";
import { ENVIRONMENT_TOKEN } from "@org/shared/ng-common/util";
import { MOBILE_VIEWPORT_TOKEN, MOBILE_VIEWPORT_VALUE } from "@org/shared/ng-common/ui";
import { authenticationInterceptor } from "@org/shared/ng-common/authentication";

import { appRoutes } from "./app.routes";
import { environment } from "../environments/environment";
import { provideHttpClient, withInterceptors } from "@angular/common/http";

export const appConfig: ApplicationConfig = {
    providers: [
        {
            provide: ENVIRONMENT_TOKEN,
            useValue: environment
        },
        provideBrowserGlobalErrorListeners(),
        provideRouter(appRoutes),
        {
            provide: MOBILE_VIEWPORT_TOKEN,
            useValue: MOBILE_VIEWPORT_VALUE
        },
        provideHttpClient(
            withInterceptors([
                authenticationInterceptor
            ])
        )
    ],
};
