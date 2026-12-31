import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { LayoutBuilderStyleAbstractComponent } from "@org/shared/ng-common/ui";

import { LayoutHeader } from "../header";

export const LAYOUT_HEADER_ONLY = "LAYOUT_HEADER_ONLY";

@Component({
    selector: "lib-layout-header-only",
    templateUrl: "./layout-header-only.html",
    imports: [
        CommonModule,
        RouterModule,
        LayoutHeader
    ]
})
export class LayoutHeaderOnly extends LayoutBuilderStyleAbstractComponent { }
