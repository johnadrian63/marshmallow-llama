import {
    ApplicationConfig,
    provideBrowserGlobalErrorListeners,
} from "@angular/core";
import { provideRouter } from "@angular/router";
import { ENVIRONMENT_TOKEN } from "@org/util";

import { appRoutes } from "./app.routes";
import { environment } from "../environments/environment";

export const appConfig: ApplicationConfig = {
    providers: [
        {
            provide: ENVIRONMENT_TOKEN,
            useValue: environment
        },
        provideBrowserGlobalErrorListeners(),
        provideRouter(appRoutes),
    ],
};
