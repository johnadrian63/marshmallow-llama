import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { MetadataService } from "@org/shared/ng-common/util";

@Component({
    selector: "lib-layout-header",
    templateUrl: "./layout-header.html",
    styleUrl: "./layout-header.css",
    imports: [
        RouterLink
    ],
})
export class LayoutHeader {
    public readonly metadata: MetadataService = inject(MetadataService);
}
