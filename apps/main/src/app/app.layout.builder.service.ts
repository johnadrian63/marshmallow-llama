import { Injectable } from "@angular/core";
import { LayoutBuilderService } from "@org/shared/ng-common/ui";
import { LayoutComponent, MAIN_LAYOUT } from "@org/main/layout";

@Injectable()
export class AppLayoutBuilderService extends LayoutBuilderService {
    public init(): void {
        this.registerLayoutRenderer(MAIN_LAYOUT, LayoutComponent);
    }
}