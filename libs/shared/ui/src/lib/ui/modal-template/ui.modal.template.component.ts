import { NgClass } from "@angular/common";
import {
    Component,
    ElementRef,
    InputSignal,
    input,
    viewChild,
    inject
} from "@angular/core";
import {
    MatDialogModule,
    MatDialogRef
} from "@angular/material/dialog";

@Component({
    selector: "lib-ui-modal-template",
    templateUrl: "./ui.modal.template.component.html",
    styleUrl: "./ui.modal.template.component.css",
    imports: [
        MatDialogModule,
        NgClass
    ]
})
export class UiModalTemplateComponent {
    public readonly headerClass: InputSignal<string> = input("");
    public readonly bodyClass: InputSignal<string> = input("");
    public readonly footerClass: InputSignal<string> = input("");
    public readonly modalBodyRef = viewChild("modalBodyRef", { read: ElementRef<HTMLElement> });

    private readonly dialogRef = inject(MatDialogRef<UiModalTemplateComponent>);

    public onClose(): void {
        this.dialogRef.close();
    }
}
