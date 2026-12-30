import { Component, model, ModelSignal } from "@angular/core";

@Component({
    selector: "lib-modal-builder-header-component",
    templateUrl: "./modal.builder.header.component.html",
})
export class ModalBuilderHeaderComponent {
    public readonly title: ModelSignal<string> = model<string>("");
}
