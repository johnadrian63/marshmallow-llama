import { Component, inject, signal } from "@angular/core";
import { RouterLink } from "@angular/router";

import { ENVIRONMENT_CONFIG_TOKEN } from "../../../token";
import { IEnvironment } from "../../../environments/environment.type";

@Component({
    selector: "app-register",
    templateUrl: "./register.html",
    imports: [RouterLink]
})
export class Register {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_CONFIG_TOKEN);

    public readonly appName = signal(this.environmentConfig.appName).asReadonly();
    public readonly logoTitle = signal(this.environmentConfig.abbr).asReadonly();
}
