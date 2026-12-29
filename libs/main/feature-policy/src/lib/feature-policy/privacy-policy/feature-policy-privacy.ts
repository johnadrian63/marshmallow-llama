import { Component, inject, Signal, signal } from "@angular/core";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/util";

@Component({
    selector: "lib-feature-policy",
    templateUrl: "./feature-policy-privacy.html",
    styleUrl: "./feature-policy-privacy.css",
    imports: [],
})
export class FeaturePolicyPrivacy {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
}
