import { Component, inject, signal } from "@angular/core";
import { RouterLink } from "@angular/router";

import { LoginService } from "./login.service";
import { ENVIRONMENT_CONFIG_TOKEN } from "../../../token";
import { IEnvironment } from "../../../environments/environment.type";

@Component({
    selector: "app-login",
    templateUrl: "./login.html",
    imports: [RouterLink],
    providers: [LoginService]
})
export class Login {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_CONFIG_TOKEN);

    public readonly appName = signal(this.environmentConfig.appName).asReadonly();
    public readonly logoTitle = signal(this.environmentConfig.abbr).asReadonly();
}
