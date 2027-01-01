import { NgClass } from "@angular/common";
import { HttpErrorResponse } from "@angular/common/http";
import { Component, computed, input, InputSignal } from "@angular/core";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";

@Component({
    selector: "lib-error-message",
    templateUrl: "./error-message.html",
    styleUrl: "./error-message.css",
    imports: [
        FaIconComponent,
        NgClass
    ]
})
export class ErrorMessage {
    public readonly bgClass: InputSignal<string> = input("");
    public readonly textClass: InputSignal<string> = input("");
    public readonly errorResponse: InputSignal<unknown> = input();
    public readonly warningIcon = faCircleXmark;
    public readonly errors = computed<string[]>(() => {
        const response = this.errorResponse();

        if (response instanceof HttpErrorResponse) {
            const errors = response.error;

            if (errors.errors && Array.isArray(errors.errors)) {
                return errors.errors;
            }

            if (errors.message) {
                return [errors.message];
            }
        }

        return ["Unknown error"];
    });
}