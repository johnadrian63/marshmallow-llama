import { InjectionToken } from "@angular/core";

import { IEnvironment } from "./environment.type";

export const ENVIRONMENT_TOKEN = new InjectionToken<IEnvironment>("Environment Configuration");
