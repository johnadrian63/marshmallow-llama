import { Component, inject, OnInit } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

import { ChatConversationService } from "./chat-conversation.service";

@Component({
    selector: "lib-chat-conversation",
    templateUrl: "./chat-conversation.html",
    styleUrl: "./chat-conversation.css",
    imports: [
        RouterLink,
        FaIconComponent,
        RouterLinkActive
    ],
    providers: [
        ChatConversationService
    ]
})
export class ChatConversation implements OnInit {
    public get dataSource(): any | undefined {
        return this.chatConversationService.value;
    }

    public readonly addIcon = faPlus;

    private readonly chatConversationService = inject(ChatConversationService);

    public ngOnInit(): void {
        console.log("do something here");
    }
}
