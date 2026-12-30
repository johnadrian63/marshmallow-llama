import {
    inject,
    Injectable,
    Injector
} from "@angular/core";
import {
    MatDialog,
    MatDialogConfig
} from "@angular/material/dialog";

import {
    IModalBuilderConfig,
    IModalBuilderHandlerRef,
    IModalBuilderHandlerService,
    ModalBuilderRenderer
} from "./modal.builder.handler.interface";
import { ModalBuilderHandlerAngularMatDialog } from "./modal.builder.handler.angular.mat.dialog";

@Injectable()
export class ModalBuilderHandlerService implements IModalBuilderHandlerService {
    private readonly dialogService: MatDialog = inject(MatDialog);

    public open(renderer: ModalBuilderRenderer, config: IModalBuilderConfig): IModalBuilderHandlerRef {
        const matDialogConfig: MatDialogConfig = {
            data: config.data,
            height: config.height,
            width: config.width,
            minHeight: config.minHeight,
            minWidth: config.minWidth,
            autoFocus: config.focus,
            panelClass: ["windows-classic-dialog", ...config.panelClass ??= []],
            injector: Injector.create({
                providers: config.providers ?? []
            })
        };

        const modalRef = this.dialogService.open(renderer, matDialogConfig);

        return new ModalBuilderHandlerAngularMatDialog(modalRef);
    }
}
