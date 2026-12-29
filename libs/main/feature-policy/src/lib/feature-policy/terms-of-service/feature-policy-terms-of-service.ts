import { Component, inject, Signal, signal } from "@angular/core";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/util";

@Component({
    selector: "lib-feature-policy-terms-of-service",
    templateUrl: "./feature-policy-terms-of-service.html",
    styleUrl: "./feature-policy-terms-of-service.css",
    imports: [],
})
export class FeaturePolicyTermsOfService {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
}
