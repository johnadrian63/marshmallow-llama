import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

import { FeatureChatHistory } from "../history";

@Component({
    selector: "lib-feature-chat-sidebar",
    templateUrl: "./feature-chat-sidebar.html",
    styleUrl: "./feature-chat-sidebar.css",
    imports: [
        RouterLink,
        FeatureChatHistory,
    ],
})
export class FeatureChatSidebar { }
