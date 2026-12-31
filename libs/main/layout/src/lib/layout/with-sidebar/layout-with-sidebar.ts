import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { LayoutBuilderStyleAbstractComponent } from "@org/shared/ng-common/ui";

import { LayoutHeader } from "../header";

export const LAYOUT_WITH_SIDEBAR = "LAYOUT_WITH_SIDEBAR";

@Component({
    selector: "lib-layout-with-sidebar",
    templateUrl: "./layout-with-sidebar.html",
    imports: [
        CommonModule,
        RouterModule,
        LayoutHeader
    ]
})
export class LayoutWithSidebar extends LayoutBuilderStyleAbstractComponent { }
