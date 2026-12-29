import {
    Component,
    effect,
    inject,
    input,
    InputSignal,
    ViewContainerRef
} from "@angular/core";
import { CommonModule } from "@angular/common";
import {
    Data,
    RouterModule
} from "@angular/router";

import { LayoutBuilderStyle } from "./layout.builder.style";
import { LayoutBuilderContextService } from "./layout.builder.style.context.service";
import { LayoutBuilderService } from "../layout.builder.service";

@Component({
    selector: "lib-layout-builder-style-renderer-component",
    template: "",
    styles: [
        `
            :host {
                display: none;
            }
        `
    ],
    imports: [
        CommonModule,
        RouterModule
    ]
})
export class LayoutBuilderStyleRendererComponent {
    public readonly data: InputSignal<Data | null> = input.required<Data | null>();

    private readonly layoutBuilderService: LayoutBuilderService = inject(LayoutBuilderService);
    private readonly layoutStyleContextService: LayoutBuilderContextService = inject(LayoutBuilderContextService);
    private readonly vcr: ViewContainerRef = inject(ViewContainerRef);
    private previousLayout: keyof typeof LayoutBuilderStyle | null = null;

    constructor() {
        effect(() => {
            const data = this.data();

            if (data) {
                this.initialize(data);
            }
        });
    }

    private initialize(data: Data): void {
        let layout = LayoutBuilderStyle.NO_LAYOUT;

        if (data["layout"]) {
            layout = data["layout"];
        }

        this.layoutBuilderService.handle(this.vcr, data, layout);
    }
}
