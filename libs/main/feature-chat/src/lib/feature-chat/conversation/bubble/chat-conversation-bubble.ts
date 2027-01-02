import { Component, model, ModelSignal } from "@angular/core";

import { ConversationMessageAdapter } from "../chat-conversation.adapter";
import { IChatConversationBubbleAssistantVisitor } from "./chat-conversation-bubble.model";

@Component({
    template: ""
})
export abstract class ChatConversationBubble {
    public readonly message: ModelSignal<ConversationMessageAdapter> = model.required();

    public abstract accept<T>(visitor: IChatConversationBubbleAssistantVisitor<T>): T;
}
