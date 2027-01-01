import { Component, input, InputSignal } from "@angular/core";

import { ErrorMessage } from "../error-message";

@Component({
    selector: "lib-error-modal-body",
    templateUrl: "./error-modal-body.html",
    imports: [ErrorMessage]
})
export class ErrorModalBody {
    public readonly errorResponse: InputSignal<unknown> = input();
}
