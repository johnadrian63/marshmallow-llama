import { Component, inject, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

import { FeatureChatHistoryService } from "./feature-chat-history.service";

@Component({
    selector: "lib-feature-chat-history",
    templateUrl: "./feature-chat-history.html",
    styleUrl: "./feature-chat-history.css",
    imports: [
        RouterLink,
        FaIconComponent,
    ],
    providers: [
        FeatureChatHistoryService
    ]
})
export class FeatureChatHistory implements OnInit {
    public get dataSource(): any | undefined {
        return this.chatListService.value;
    }

    public readonly addIcon = faPlus;

    private readonly chatListService = inject(FeatureChatHistoryService);

    public ngOnInit(): void {
        console.log("do something here");
    }

    public test(): void {
        // do nothing
    }
}
