import { Component, inject } from "@angular/core";
import { MetadataService } from "@org/shared/ng-common/util";

@Component({
    selector: "lib-feature-policy",
    templateUrl: "./policy-privacy.html",
    styleUrl: "./policy-privacy.css",
    imports: [],
})
export class PolicyPrivacy {
    public readonly metadata: MetadataService = inject(MetadataService);
}
