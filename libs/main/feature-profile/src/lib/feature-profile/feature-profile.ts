import { Component, inject } from "@angular/core";
import { ModalBuilderHandlerService } from "@org/shared/ng-common/ui";

import { FeatureProfileModalService } from "./feature-profile.modal.service";

@Component({
    selector: "lib-feature-profile",
    templateUrl: "./feature-profile.html",
    styleUrl: "./feature-profile.css",
    imports: [],
    providers: [
        ModalBuilderHandlerService,
        FeatureProfileModalService
    ],
})
export class FeatureProfile {
    private readonly modalService = inject(FeatureProfileModalService);

    public open(): void {
        this.modalService.open();
    }
}
