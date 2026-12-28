import { Component, inject, signal } from "@angular/core";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/util";

@Component({
    template: ""
})
export abstract class FeatureAuth {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName = signal(this.environmentConfig.appName).asReadonly();
    public readonly logoTitle = signal(this.environmentConfig.abbr).asReadonly();
}