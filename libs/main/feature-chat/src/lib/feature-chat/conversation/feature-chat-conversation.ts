import { Component, inject, OnInit } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

import { FeatureChatHistoryService } from "./feature-chat-conversation.service";

@Component({
    selector: "lib-feature-chat-conversation",
    templateUrl: "./feature-chat-conversation.html",
    styleUrl: "./feature-chat-conversation.css",
    imports: [
        RouterLink,
        FaIconComponent,
        RouterLinkActive
    ],
    providers: [
        FeatureChatHistoryService
    ]
})
export class FeatureChatConversation implements OnInit {
    public get dataSource(): any | undefined {
        return this.chatListService.value;
    }

    public readonly addIcon = faPlus;

    private readonly chatListService = inject(FeatureChatHistoryService);

    public ngOnInit(): void {
        console.log("do something here");
    }
}
