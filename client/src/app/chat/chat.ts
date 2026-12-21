import { Component, inject, signal } from "@angular/core";

import { ENVIRONMENT_CONFIG_TOKEN } from "../../token";
import { IEnvironment } from "../../environments/environment.type";

@Component({
    selector: "app-chat",
    templateUrl: "./chat.html",
})
export class Chat {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_CONFIG_TOKEN);

    public readonly appName = signal(this.environmentConfig.appName).asReadonly();
    public readonly logoTitle = signal(this.environmentConfig.abbr).asReadonly();
}