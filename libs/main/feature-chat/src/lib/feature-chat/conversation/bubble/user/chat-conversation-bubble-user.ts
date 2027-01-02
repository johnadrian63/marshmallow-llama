import { Component } from "@angular/core";
import { DatePipe } from "@angular/common";

import { ChatConversationBubble } from "../chat-conversation-bubble";
import { IChatConversationBubbleAssistantVisitor } from "../chat-conversation-bubble.model";

@Component({
    selector: "lib-feature-chat-conversation-bubble-user",
    templateUrl: "./chat-conversation-bubble-user.html",
    styleUrl: "./chat-conversation-bubble-user.css",
    imports: [
        DatePipe
    ]
})
export class ChatConversationBubbleUser extends ChatConversationBubble {
    public override accept<T>(visitor: IChatConversationBubbleAssistantVisitor<T>): T {
        return visitor.visitUser(this);
    }
}