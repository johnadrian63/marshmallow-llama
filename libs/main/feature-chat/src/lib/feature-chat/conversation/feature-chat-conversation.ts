import { Component, inject } from "@angular/core";

import { FeatureChatConversationService } from "./feature-chat-conversation.service";

@Component({
    selector: "lib-feature-chat-conversation",
    templateUrl: "./feature-chat-conversation.html",
    styleUrl: "./feature-chat-conversation.css",
    providers: [
        FeatureChatConversationService
    ]
})
export class FeatureChatConversation {
    private readonly conversationService = inject(FeatureChatConversationService);
}
