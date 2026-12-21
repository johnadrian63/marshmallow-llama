import { ApplicationConfig, provideBrowserGlobalErrorListeners } from "@angular/core";
import { provideRouter } from "@angular/router";

import { routes } from "./app.routes";
import { ENVIRONMENT_CONFIG_TOKEN } from "../token";
import { environment } from "../environments/environment";

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        {
            provide: ENVIRONMENT_CONFIG_TOKEN,
            useValue: environment
        }
    ]
};
