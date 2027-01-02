import { Component } from "@angular/core";
import { DatePipe } from "@angular/common";

import { ChatConversationBubble } from "../chat-conversation-bubble";
import { IChatConversationBubbleAssistantVisitor } from "../chat-conversation-bubble.model";

@Component({
    selector: "lib-feature-chat-conversation-bubble-assistant",
    templateUrl: "./chat-conversation-bubble-assistant.html",
    styleUrl: "./chat-conversation-bubble-assistant.css",
    imports: [
        DatePipe
    ]
})
export class ChatConversationBubbleAssistant extends ChatConversationBubble {
    public override accept<T>(visitor: IChatConversationBubbleAssistantVisitor<T>): T {
        return visitor.visitAssistant(this);
    }
}
