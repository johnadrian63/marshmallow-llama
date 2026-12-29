import { Component, inject, OnInit, Signal, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/util";

import { FeatureChatListService } from "./feature-chat-list.service";

@Component({
    selector: "lib-feature-chat-list",
    templateUrl: "./feature-chat-list.html",
    styleUrl: "./feature-chat-list.css",
    imports: [RouterLink],
    providers: [
        FeatureChatListService
    ]
})
export class FeatureChatList implements OnInit {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly chatListService = inject(FeatureChatListService);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
    public readonly abbr: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
    public readonly logoTitle: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();

    public ngOnInit(): void {
        this.chatListService.getConversations()
            .subscribe();
    }

    public test(): void {
        this.chatListService.getConversations()
            .subscribe();
    }
}
