import { Component, inject } from "@angular/core";

import { ModalBuilderService } from "../../modal.builder.service";

@Component({
    selector: "lib-modal-builder-footer-component",
    templateUrl: "./modal.builder.footer.component.html",
    styleUrl: "./modal.builder.footer.component.css",
})
export class ModalBuilderFooterComponent {
    private readonly modalBuilderService: ModalBuilderService = inject(ModalBuilderService);

    public submit(): void {
        this.modalBuilderService.handleSubmit();
    }

    public close(): void {
        this.modalBuilderService.close();
    }
}
