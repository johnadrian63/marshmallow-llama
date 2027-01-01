import { NgClass } from "@angular/common";
import { Component, computed, input, InputSignal } from "@angular/core";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";

@Component({
    selector: "lib-avatar",
    templateUrl: "./avatar.html",
    imports: [
        NgClass,
        FaIconComponent,
    ]
})
export class Avatar {
    public readonly text: InputSignal<string> = input("");
    public readonly imageUrl: InputSignal<string> = input("");
    public readonly additionalClass: InputSignal<string> = input("");
    public readonly initial = computed(() => {
        const initial = this.text();

        return initial ? initial[0] : "";
    });
    public readonly defaultIcon = faCircleUser;
}