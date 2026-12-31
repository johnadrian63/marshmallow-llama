import { Component, inject, linkedSignal, Resource, signal, WritableSignal } from "@angular/core";
import { Router } from "@angular/router";
import { form, FormField, FormRoot, required } from "@angular/forms/signals";
import { lastValueFrom, map } from "rxjs";
import { ListResponse, ModelResponse } from "ollama";
import { rxResource } from "@angular/core/rxjs-interop";
import { ICreateConversationDto } from "@org/shared/contracts";

import { FeatureChatAiService } from "../shared/feature-chat-ai.service";
import { FeatureChatConversationService } from "../conversation/messages/feature-chat-messages.service";

@Component({
    selector: "lib-feature-chat-form",
    templateUrl: "./feature-chat-form.html",
    styleUrl: "./feature-chat-form.css",
    imports: [
        FormRoot,
        FormField,
    ],
    providers: [
        FeatureChatConversationService
    ],
})
export class FeatureChatForm {
    public readonly models: Resource<ModelResponse[]> = rxResource({
        stream: () => this.aiService.getModels().pipe(
            map((response: ListResponse) => response.models)
        ),
        defaultValue: [],
    }).asReadonly();

    public readonly conversationModel = linkedSignal<ICreateConversationDto>(() => ({
        title: "",
        aiModel: (this.models.value().length > 0 ? this.models.value()[0].name : "")
    }));

    public readonly conversationForm = form(this.conversationModel,
        (schemaPath) => {
            required(schemaPath.title);
        },
        {
            submission: {
                action: async (field) => {
                    try {
                        this.isLoading.set(true);
                        const result = await lastValueFrom(this.conversationService.createConversation(field().value()));

                        this.router.navigate(["/chat", result.id]);
                    } catch (error) {
                        console.log(error);
                    } finally {
                        this.isLoading.set(false);
                    }
                }
            }
        });

    private readonly conversationService: FeatureChatConversationService = inject(FeatureChatConversationService);
    private readonly aiService: FeatureChatAiService = inject(FeatureChatAiService);
    private readonly router: Router = inject(Router);
    private readonly isLoading: WritableSignal<boolean> = signal(false);
}
