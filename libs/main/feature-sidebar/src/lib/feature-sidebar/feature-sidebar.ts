import { Component, inject } from "@angular/core";
import { rxResource } from "@angular/core/rxjs-interop";
import { RouterLink } from "@angular/router";
import { Observable } from "rxjs";
import { ChatConversation } from "@org/main/shared/ui";
import { IUserResponseDto } from "@org/shared/contracts";
import { AuthenticationService } from "@org/shared/ng-common/authentication";

@Component({
    selector: "lib-feature-sidebar",
    templateUrl: "./feature-sidebar.html",
    styleUrl: "./feature-sidebar.css",
    imports: [
        RouterLink,
        ChatConversation
    ],
})
export class FeatureSidebar {
    public readonly currentUser = rxResource({
        stream: () => this.fetchCurrentUser(),
    });

    private readonly authenticationService = inject(AuthenticationService);

    private fetchCurrentUser(): Observable<IUserResponseDto> {
        return this.authenticationService.currentUser();
    }
}
