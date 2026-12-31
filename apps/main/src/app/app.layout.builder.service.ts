import { Injectable } from "@angular/core";
import { LayoutBuilderService } from "@org/shared/ng-common/ui";
import { LayoutWithSidebar, LAYOUT_WITH_SIDEBAR, LAYOUT_HEADER_ONLY, LayoutHeaderOnly } from "@org/main/layout";

@Injectable()
export class AppLayoutBuilderService extends LayoutBuilderService {
    public init(): void {
        this.registerLayout(LAYOUT_WITH_SIDEBAR, LayoutWithSidebar);
        this.registerLayout(LAYOUT_HEADER_ONLY, LayoutHeaderOnly);
    }
}