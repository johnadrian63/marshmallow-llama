import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ChatConversation, Avatar } from "@org/main/shared/ui";
import { AuthenticationService } from "@org/shared/ng-common/authentication";

@Component({
    selector: "lib-feature-sidebar",
    templateUrl: "./feature-sidebar.html",
    styleUrl: "./feature-sidebar.css",
    imports: [
        RouterLink,
        ChatConversation,
        Avatar
    ],
})
export class FeatureSidebar {
    public readonly authenticationService = inject(AuthenticationService);
}
