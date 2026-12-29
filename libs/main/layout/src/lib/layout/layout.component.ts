import { Component, inject, Signal, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { LayoutBuilderStyleAbstractComponent } from "@org/shared/ui";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/util";

import { LayoutHeader } from "./header";

export const MAIN_LAYOUT = "MAIN_LAYOUT";

@Component({
    selector: "lib-layout-component",
    templateUrl: "./layout.component.html",
    imports: [
        CommonModule,
        RouterModule,
        LayoutHeader
    ]
})
export class LayoutComponent extends LayoutBuilderStyleAbstractComponent {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public readonly appName: Signal<string> = signal(this.environmentConfig.appName).asReadonly();
}
