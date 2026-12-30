import { inject, Service, signal } from "@angular/core";
import { IEnvironment } from "./environment.type";
import { ENVIRONMENT_TOKEN } from "./environment.token";

@Service()
export class EnvironmentService {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);
    public readonly appName = signal(this.environmentConfig.appName).asReadonly();
    public readonly abbr = signal(this.environmentConfig.abbr).asReadonly();
}