import { Component, inject, Signal, signal } from "@angular/core";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/util";

@Component({
    selector: "lib-feature-chat",
    imports: [],
    templateUrl: "./feature-chat.html",
    styleUrl: "./feature-chat.css",
})
export class FeatureChat {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
    public readonly abbr: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
    public readonly logoTitle: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
}
