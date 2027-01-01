import { Component, DestroyRef, inject, ResourceRef, Signal } from "@angular/core";
import { ActivatedRoute, ParamMap } from "@angular/router";
import { rxResource, toSignal } from "@angular/core/rxjs-interop";
import { map, tap } from "rxjs";
import { MetadataService } from "@org/shared/ng-common/util";
import { IConversationResponseDto } from "@org/shared/contracts";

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
    private readonly metadataService = inject(MetadataService);
    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private readonly destroyRef = inject(DestroyRef);

    constructor() {
        this.destroyRef.onDestroy(() => {
            this.metadataService.setTitle("");
        });
    }

    private readonly conversationId: Signal<string | null> = toSignal(this.activatedRoute.paramMap.pipe(map((param: ParamMap) => param.get("id"))), {
        initialValue: null
    });

    public readonly conversationRef: ResourceRef<IConversationResponseDto | undefined> = rxResource({
        params: () => {
            return {
                conversationId: this.conversationId()
            };
        },
        stream: ({ params }) => this.conversationService.getConversation(params.conversationId!)
            .pipe(
                tap(({ title }: IConversationResponseDto) => this.metadataService.setTitle(title))
            )
    });
}
