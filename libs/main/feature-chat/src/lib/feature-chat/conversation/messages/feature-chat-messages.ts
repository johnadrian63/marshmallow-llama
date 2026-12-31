import { Component, inject } from "@angular/core";

import { FeatureChatConversationService } from "./feature-chat-messages.service";

@Component({
    selector: "lib-feature-chat-messages",
    templateUrl: "./feature-chat-messages.html",
    styleUrl: "./feature-chat-messages.css",
    providers: [
        FeatureChatConversationService
    ]
})
export class FeatureChatMessages {
    private readonly conversationService = inject(FeatureChatConversationService);
}
