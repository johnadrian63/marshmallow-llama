import { Component, inject, Signal, signal } from "@angular/core";
import { EnvironmentService } from "@org/shared/ng-common/util";

@Component({
    selector: "lib-feature-policy",
    templateUrl: "./feature-policy-privacy.html",
    styleUrl: "./feature-policy-privacy.css",
    imports: [],
})
export class FeaturePolicyPrivacy {
    public readonly environmentService: EnvironmentService = inject(EnvironmentService);
    public readonly year: Signal<number> = signal(new Date().getFullYear()).asReadonly();
}
