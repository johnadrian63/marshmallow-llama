import { Component } from "@angular/core";
import { LayoutBuilder, LayoutBuilderStyleRendererComponent } from "@org/ui";

@Component({
    selector: "app-root",
    templateUrl: "./app.html",
    styleUrl: "./app.css",
    imports: [LayoutBuilderStyleRendererComponent],
})
export class App extends LayoutBuilder { }
