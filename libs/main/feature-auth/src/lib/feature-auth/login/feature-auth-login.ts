import { Component, inject, Signal, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/util";

@Component({
    selector: "lib-feature-auth-login",
    templateUrl: "./feature-auth-login.html",
    styleUrl: "./feature-auth-login.css",
    imports: [RouterLink],
})
export class FeatureAuthLogin {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
    public readonly logoTitle: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
}
