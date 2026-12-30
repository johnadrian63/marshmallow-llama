import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { LayoutBuilderStyleAbstractComponent } from "@org/shared/ng-common/ui";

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
export class LayoutComponent extends LayoutBuilderStyleAbstractComponent { }
