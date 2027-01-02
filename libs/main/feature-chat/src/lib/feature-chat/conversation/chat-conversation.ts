import { Component, DestroyRef, inject, ResourceRef, Signal } from "@angular/core";
import { ActivatedRoute, ParamMap } from "@angular/router";
import { rxResource, toSignal } from "@angular/core/rxjs-interop";
import { map, tap } from "rxjs";
import { MetadataService } from "@org/shared/ng-common/util";
import { ConversationResponseDto } from "@org/shared/contracts";

import { ChatInputWindow } from "./input-window";
import { ConversationMessageAdapter } from "./chat-conversation.adapter";
import { FeatureChatConversationService } from "./chat-conversation.service";
import { FeatureChatConversationBubbleResolver } from "./bubble/chat-conversation-bubble-resolver";

@Component({
    selector: "lib-feature-chat-conversation",
    templateUrl: "./chat-conversation.html",
    styleUrl: "./chat-conversation.css",
    providers: [
        FeatureChatConversationService
    ],
    imports: [
        ChatInputWindow,
        FeatureChatConversationBubbleResolver
    ]
})
export class ChatConversation {
    private readonly conversationService = inject(FeatureChatConversationService);
    private readonly metadataService = inject(MetadataService);
    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private readonly destroyRef = inject(DestroyRef);

    constructor() {
        this.destroyRef.onDestroy(() => {
            this.metadataService.setTitle("");
        });
    }

    // add validation for invalid or empty conversationId
    private readonly conversationId: Signal<string | null> = toSignal(this.activatedRoute.paramMap.pipe(map((param: ParamMap) => param.get("id"))), {
        initialValue: null
    });

    public readonly conversationRef: ResourceRef<ConversationResponseDto | undefined> = rxResource({
        params: () => {
            return {
                conversationId: this.conversationId()
            };
        },
        stream: ({ params }) => this.conversationService.getConversation(params.conversationId!)
            .pipe(
                tap(({ title }: ConversationResponseDto) => this.metadataService.setTitle(title))
            )
    });

    public readonly conversationMessagesRef: ResourceRef<ConversationMessageAdapter[] | undefined> = rxResource({
        params: () => {
            return {
                conversationId: this.conversationId()
            };
        },
        stream: ({ params }) => this.conversationService.getConversationMessages(params.conversationId!)
            .pipe(
                map((conversationMessages) => {
                    return conversationMessages.map((message) => {
                        return new ConversationMessageAdapter(message);
                    });
                })
            )
    });
}
