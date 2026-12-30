import { Component } from "@angular/core";
import { LayoutBuilder, LayoutBuilderService, LayoutBuilderStyleRendererComponent } from "@org/shared/ng-common/ui";

import { AppLayoutBuilderService } from "./app.layout.builder.service";

@Component({
    selector: "app-root",
    templateUrl: "./app.html",
    styleUrl: "./app.css",
    providers: [
        AppLayoutBuilderService,
        {
            provide: LayoutBuilderService,
            useExisting: AppLayoutBuilderService,
        }
    ],
    imports: [LayoutBuilderStyleRendererComponent],
})
export class App extends LayoutBuilder { }
