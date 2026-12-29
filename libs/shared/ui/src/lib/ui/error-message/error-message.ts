import { Component, input, InputSignal } from "@angular/core";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";

@Component({
    selector: "lib-error-message",
    templateUrl: "./error-message.html",
    styleUrl: "./error-message.css",
    imports: [FaIconComponent,]
})
export class ErrorMessage {
    public readonly errorResponse: InputSignal<unknown> = input();
    public readonly warningIcon = faCircleXmark;
}