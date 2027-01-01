import { Router } from "@angular/router";
import { disabled, form, FormField, FormRoot, required } from "@angular/forms/signals";
import { Component, computed, inject, linkedSignal, Resource, Signal, signal, WritableSignal } from "@angular/core";
import { lastValueFrom, map } from "rxjs";
import { ListResponse, ModelResponse } from "ollama";
import { rxResource } from "@angular/core/rxjs-interop";
import { ICreateConversationDto } from "@org/shared/contracts";

import { FeatureChatAiService } from "../shared/feature-chat-ai.service";
import { FeatureChatFormGreetings } from "./greetings/feature-chat-form-greetings";
import { FeatureChatConversationService } from "../conversation/feature-chat-conversation.service";

@Component({
    selector: "lib-feature-chat-form",
    templateUrl: "./feature-chat-form.html",
    styleUrl: "./feature-chat-form.css",
    imports: [
        FormRoot,
        FormField,
        FeatureChatFormGreetings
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
    public readonly selectedModel: Signal<string> = computed(() => {
        const models = this.models.value();

        if (models.length > 0) {
            return models[0].name;
        }

        return "";
    });
    public readonly conversationModel = linkedSignal<ICreateConversationDto>(() => ({
        title: "",
        aiModel: this.selectedModel()
    }));

    public readonly conversationForm = form(this.conversationModel,
        (schemaPath) => {
            required(schemaPath.title);

            disabled(schemaPath.aiModel, {
                when: () => this.models.isLoading(),
            });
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
