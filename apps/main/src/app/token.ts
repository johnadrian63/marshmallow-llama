import { InjectionToken } from "@angular/core";

import { IEnvironment } from "../environments/environment.type";

export const ENVIRONMENT_CONFIG_TOKEN = new InjectionToken<IEnvironment>("Environment Configuration");
