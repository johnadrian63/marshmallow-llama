import { Type } from "@angular/core";

import { ChatConversationBubbleAssistant } from "./assistant";
import { ChatConversationBubble } from "./chat-conversation-bubble";
import { ConversationMessageAdapter } from "../chat-conversation.adapter";
import { ChatConversationBubbleUser } from "./user/chat-conversation-bubble-user";

export class ChatConversationBubbleFactory {
    public static create(message: ConversationMessageAdapter): Type<ChatConversationBubble>{
        if (message.role === "user") {
            return ChatConversationBubbleUser;
        }

        if (message.role === "assistant") {
            return ChatConversationBubbleAssistant;
        }

        throw new Error("role not supported");
    }
}