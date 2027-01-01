import { DestroyRef, inject, Injectable, signal, ViewContainerRef, WritableSignal } from "@angular/core";

import { ErrorModalBody } from "./error-modal-body";
import { ModalBuilderService } from "../modal-builder/modal.builder.service";
import { ModalBuilderHeaderComponent } from "../modal-builder/component/header/modal.builder.header.component";

@Injectable()
export class ErrorModalService extends ModalBuilderService {
    constructor() {
        super();

        this.destroyRef.onDestroy(() => {
            this.errorResponse.set(null);
        });
    }

    public readonly errorResponse: WritableSignal<unknown> = signal(null);

    private readonly destroyRef = inject(DestroyRef);

    public override handleModalHeader(vcr: ViewContainerRef): void {
        const componentRef = vcr.createComponent(ModalBuilderHeaderComponent);

        componentRef.setInput("title", "Error message...");
    }

    public override handleModalBody(vcr: ViewContainerRef): void {
        const componentRef = vcr.createComponent(ErrorModalBody);

        componentRef.setInput("errorResponse", this.errorResponse());
    }

    public render(errorResponse: unknown): void {
        this.errorResponse.set(errorResponse);

        super.open();
    }

    public override handleModalFooter(vcr: ViewContainerRef): void {
        // not supported
    }

    public override handleBeforeClosed(): void {
        // not supported
    }

    public override handleAfterClosed(): void {
        // not supported
    }

    public override async handleSubmit(): Promise<void> {
        // not supported
    }
}