import { Component, InputSignal, ViewContainerRef, effect, inject, input } from "@angular/core";

import { ConversationMessageAdapter } from "../chat-conversation.adapter";
import { ChatConversationBubbleFactory } from "./chat-conversation-bubble.factory";
import { ChatConversationBubbleAssistantVisitor } from "./chat-conversation-bubble.model";

@Component({
    selector: "lib-chat-conversation-bubble-resolver",
    template: "",
})
export class FeatureChatConversationBubbleResolver {
    public readonly message: InputSignal<ConversationMessageAdapter> = input.required();

    private readonly vcr: ViewContainerRef = inject(ViewContainerRef);

    constructor() {
        effect(() => {
            console.log(this.message())
            const visitor = ChatConversationBubbleFactory.create(this.message());
            const componentRef = this.vcr.createComponent(visitor);

            componentRef.instance.accept(new ChatConversationBubbleAssistantVisitor(this.message()));
        });
    }
}