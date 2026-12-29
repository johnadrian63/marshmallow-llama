import { Component, inject, Signal, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/util";

@Component({
    selector: "lib-layout-header",
    templateUrl: "./layout-header.html",
    styleUrl: "./layout-header.css",
    imports: [
        RouterLink
    ],
})
export class LayoutHeader {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
    public readonly abbr: Signal<string> = signal(this.environmentConfig.abbr).asReadonly();
}
