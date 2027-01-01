import { Component, inject } from "@angular/core";
import { MetadataService } from "@org/shared/ng-common/util";

@Component({
    selector: "lib-feature-policy",
    templateUrl: "./feature-policy-privacy.html",
    styleUrl: "./feature-policy-privacy.css",
    imports: [],
})
export class FeaturePolicyPrivacy {
    public readonly metadata: MetadataService = inject(MetadataService);
}
