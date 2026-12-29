import { Component, inject, signal, WritableSignal } from "@angular/core";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/util";

@Component({
    template: ""
})
export abstract class FeatureAuth {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly isLoading: WritableSignal<boolean> = signal(false);
    public readonly errorResponse: WritableSignal<unknown> = signal(null);
    public readonly appName = signal(this.environmentConfig.appName).asReadonly();
    public readonly logoTitle = signal(this.environmentConfig.abbr).asReadonly();
}