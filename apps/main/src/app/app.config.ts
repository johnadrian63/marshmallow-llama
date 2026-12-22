import {
    ApplicationConfig,
    provideBrowserGlobalErrorListeners,
} from "@angular/core";
import { provideRouter } from "@angular/router";

import { appRoutes } from "./app.routes";
import { ENVIRONMENT_CONFIG_TOKEN } from "./token";
import { environment } from "../environments/environment";

export const appConfig: ApplicationConfig = {
    providers: [
        {
            provide: ENVIRONMENT_CONFIG_TOKEN,
            useValue: environment
        },
        provideBrowserGlobalErrorListeners(),
        provideRouter(appRoutes),
    ],
};
