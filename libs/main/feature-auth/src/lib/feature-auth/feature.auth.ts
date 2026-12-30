import { Component, inject, signal, WritableSignal } from "@angular/core";
import { EnvironmentService } from "@org/shared/ng-common/util";

@Component({
    template: ""
})
export abstract class FeatureAuth {
    public readonly environmentService: EnvironmentService = inject(EnvironmentService);
    public readonly isLoading: WritableSignal<boolean> = signal(false);
    public readonly errorResponse: WritableSignal<unknown> = signal(null);
}