import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ChatConversation, Avatar } from "@org/main/shared/ui";
import { AuthenticationService } from "@org/shared/ng-common/authentication";

@Component({
    selector: "lib-feature-sidebar",
    templateUrl: "./sidebar.html",
    styleUrl: "./sidebar.css",
    imports: [
        RouterLink,
        ChatConversation,
        Avatar
    ],
})
export class Sidebar {
    public readonly authenticationService = inject(AuthenticationService);
}
