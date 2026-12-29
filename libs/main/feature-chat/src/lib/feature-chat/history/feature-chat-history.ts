import { Component, inject, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";

import { FeatureChatListService } from "./feature-chat-history.service";

@Component({
    selector: "lib-feature-chat-history",
    templateUrl: "./feature-chat-history.html",
    styleUrl: "./feature-chat-history.css",
    imports: [RouterLink],
    providers: [
        FeatureChatListService
    ]
})
export class FeatureChatHistory implements OnInit {
    private readonly chatListService = inject(FeatureChatListService);

    public ngOnInit(): void {
        this.chatListService.getConversations()
            .subscribe();
    }

    public test(): void {
        this.chatListService.getConversations()
            .subscribe();
    }
}
