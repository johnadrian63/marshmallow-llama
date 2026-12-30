import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { EnvironmentService } from "@org/shared/ng-common/util";

@Component({
    selector: "lib-layout-header",
    templateUrl: "./layout-header.html",
    styleUrl: "./layout-header.css",
    imports: [
        RouterLink
    ],
})
export class LayoutHeader {
    public readonly environmentService: EnvironmentService = inject(EnvironmentService);
}
