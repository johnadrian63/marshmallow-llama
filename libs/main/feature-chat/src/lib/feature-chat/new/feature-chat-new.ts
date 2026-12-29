import { Component, inject, Signal, signal } from "@angular/core";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/util";

@Component({
    selector: "lib-feature-chat-new",
    templateUrl: "./feature-chat-new.html",
    styleUrl: "./feature-chat-new.css",
    imports: [],
})
export class FeatureChatNew {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
    public readonly abbr: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
    public readonly logoTitle: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
}
