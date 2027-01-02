import { Component, inject, Signal, signal } from "@angular/core";
import { MetadataService } from "@org/shared/ng-common/util";

@Component({
    selector: "lib-feature-policy-terms-of-service",
    templateUrl: "./policy-terms-of-service.html",
    styleUrl: "./policy-terms-of-service.css",
    imports: [],
})
export class PolicyTermsOfService {
    public readonly metadata: MetadataService = inject(MetadataService);
    public readonly year: Signal<number> = signal(new Date().getFullYear()).asReadonly();
}
