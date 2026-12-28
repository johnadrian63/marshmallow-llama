import {
    Component,
    inject,
    OnInit,
    viewChild,
    ViewContainerRef
} from "@angular/core";

import { ModalBuilderService } from "./modal.builder.service";
import { UiModalTemplateComponent } from "../modal-template/ui.modal.template.component";

@Component({
    selector: "lib-modal-builder-component",
    templateUrl: "./modal.builder.component.html",
    imports: [UiModalTemplateComponent],
})
export class ModalBuilderComponent implements OnInit {
    public get bodyClass(): string {
        return this.modalBuilderService.bodyClass;
    }

    private readonly headerVcr = viewChild.required("headerVcr", {
        read: ViewContainerRef,
    });
    private readonly bodyVcr = viewChild.required("bodyVcr", {
        read: ViewContainerRef,
    });
    private readonly footerVcr = viewChild.required("footerVcr", {
        read: ViewContainerRef,
    });
    private readonly modalBuilderService: ModalBuilderService = inject(ModalBuilderService);

    public ngOnInit(): void {
        this.modalBuilderService.handleModalHeader(this.headerVcr());
        this.modalBuilderService.handleModalBody(this.bodyVcr());
        this.modalBuilderService.handleModalFooter(this.footerVcr());
    }
}
