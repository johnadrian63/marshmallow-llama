import { Component, inject, Signal, signal } from "@angular/core";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/util";
import { RouterLink } from "@angular/router";

@Component({
    selector: "lib-feature-chat-list",
    templateUrl: "./feature-chat-list.html",
    styleUrl: "./feature-chat-list.css",
    imports: [RouterLink],
})
export class FeatureChatList {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
    public readonly abbr: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
    public readonly logoTitle: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
}
