import { Component, inject, signal } from "@angular/core";
import { Router } from "@angular/router";
import { form, FormField, FormRoot, required } from "@angular/forms/signals";
import { lastValueFrom } from "rxjs";
import { ICreateConversationDto } from "@org/shared/contracts";

import { FeatureChatConversationService } from "../conversation/feature-chat-conversation.service";

@Component({
    selector: "lib-feature-chat-new",
    templateUrl: "./feature-chat-new.html",
    styleUrl: "./feature-chat-new.css",
    imports: [
        FormRoot,
        FormField,
    ],
    providers: [
        FeatureChatConversationService
    ],
})
export class FeatureChatNew {
    public readonly conversationModel = signal<ICreateConversationDto>({
        title: "",
        aiModel: ""
    });
    public readonly conversationForm = form(this.conversationModel,
        (schemaPath) => {
            required(schemaPath.title);
        },
        {
            submission: {
                action: async (field) => {
                    const result = await lastValueFrom(this.conversationService.createConversation(field().value()));

                    this.router.navigateByUrl("/chat");
                }
            }
        });

    private readonly conversationService: FeatureChatConversationService = inject(FeatureChatConversationService);
    private readonly router: Router = inject(Router);
}
