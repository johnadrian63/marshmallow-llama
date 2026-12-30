import { Component, inject, Signal, signal } from "@angular/core";
import { EnvironmentService } from "@org/shared/ng-common/util";

@Component({
    selector: "lib-feature-policy-terms-of-service",
    templateUrl: "./feature-policy-terms-of-service.html",
    styleUrl: "./feature-policy-terms-of-service.css",
    imports: [],
})
export class FeaturePolicyTermsOfService {
    public readonly environmentService: EnvironmentService = inject(EnvironmentService);
    public readonly year: Signal<number> = signal(new Date().getFullYear()).asReadonly();
}
