import { Component, inject, signal, WritableSignal } from "@angular/core";
import { MetadataService } from "@org/shared/ng-common/util";

@Component({
    template: ""
})
export abstract class FeatureAuth {
    public readonly metadata: MetadataService = inject(MetadataService);
    public readonly isLoading: WritableSignal<boolean> = signal(false);
    public readonly errorResponse: WritableSignal<unknown> = signal(null);
}