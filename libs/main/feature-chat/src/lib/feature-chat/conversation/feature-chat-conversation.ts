import { Component, inject, OnInit } from "@angular/core";

import { FeatureChatListService } from "./feature-chat-conversation.service";

@Component({
    selector: "lib-feature-chat-conversation",
    templateUrl: "./feature-chat-conversation.html",
    styleUrl: "./feature-chat-conversation.css",
    providers: [
        FeatureChatListService
    ]
})
export class FeatureChatConversation implements OnInit {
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
