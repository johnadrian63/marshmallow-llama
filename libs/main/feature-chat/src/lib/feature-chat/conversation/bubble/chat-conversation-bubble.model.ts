import { ConversationMessageAdapter } from "../chat-conversation.adapter";
import { ChatConversationBubbleAssistant } from "./assistant/chat-conversation-bubble-assistant";
import { ChatConversationBubbleUser as ChatConversationBubbleUser } from "./user/chat-conversation-bubble-user";

export interface IChatConversationBubbleAssistantVisitor<T> {
    visitUser(component: ChatConversationBubbleUser): T;
    visitAssistant(component: ChatConversationBubbleAssistant): T;
}

export class ChatConversationBubbleAssistantVisitor implements IChatConversationBubbleAssistantVisitor<void> {
    constructor(
        private readonly message: ConversationMessageAdapter,
    ) { }

    public visitUser(component: ChatConversationBubbleUser): void {
        component.message.set(this.message);
    }

    public visitAssistant(component: ChatConversationBubbleAssistant): void {
        component.message.set(this.message);
    }
};