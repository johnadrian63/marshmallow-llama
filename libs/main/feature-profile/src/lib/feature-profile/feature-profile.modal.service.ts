import { Injectable, ViewContainerRef } from "@angular/core";
import { ModalBuilderBodyComponent, ModalBuilderFooterComponent, ModalBuilderHeaderComponent, ModalBuilderService } from "@org/shared/ng-common/ui";

@Injectable()
export class FeatureProfileModalService extends ModalBuilderService {
    // public override get bodyClass(): string {
    //     return "p-0!";
    // }

    public override handleModalHeader(vcr: ViewContainerRef): void {
        const componentRef = vcr.createComponent(ModalBuilderHeaderComponent);

        componentRef.setInput("title", "Example Window Classic Dialog");
    }

    public override handleModalBody(vcr: ViewContainerRef): void {
        vcr.createComponent(ModalBuilderBodyComponent);
    }

    public override handleModalFooter(vcr: ViewContainerRef): void {
        vcr.createComponent(ModalBuilderFooterComponent);
    }

    public override handleBeforeClosed(): void {
        // throw new Error("Method not implemented.");
    }

    public override handleAfterClosed(): void {
        // throw new Error("Method not implemented.");
    }

    public override async handleSubmit(): Promise<void> {
        // throw new Error("Method not implemented.");
    }
}