import { Data } from "@angular/router";
import { Renderer2 } from "@angular/core";

import { LayoutBuilderStyleAdapterNoLayout } from "./adapter/layout.builder.style.adapter.no.layout";
import { LayoutBuilderStyleAdapterTwoColumns } from "./adapter/layout.builder.style.adapter.two.columns";
import { LayoutBuilderStyleAdapterWithSidebar } from "./adapter/layout.builder.style.adapter.with.sidebar";
import { LayoutBuilderStyleAdapterWithoutSidebar } from "./adapter/layout.builder.style.adapter.without.sidebar";
import { LayoutBuilderBodyBackgroundMode, layoutBuilderBodyClassMapper } from "./layout.builder.body.class.mapper";

export interface ILayoutBuilderStyleVisitor {
    visitNoLayout(adapter: LayoutBuilderStyleAdapterNoLayout): void;
    visitWithSidebar(adapter: LayoutBuilderStyleAdapterWithSidebar): void;
    visitWithSidebarV2(adapter: LayoutBuilderStyleAdapterWithSidebar): void;
    visitWithoutSidebar(adapter: LayoutBuilderStyleAdapterWithoutSidebar): void;
    visitTwoColumns(adapter: LayoutBuilderStyleAdapterTwoColumns): void;
}

export class LayoutStyleVisitor implements ILayoutBuilderStyleVisitor {
    constructor(
        private readonly renderer: Renderer2,
        private readonly document: Document,
        data: Data
    ) {
        const backgroundMode = this.getBackgroundMode(data["bodyBackgroundMode"]);

        if (backgroundMode) {
            this.renderer.addClass(this.document.body, backgroundMode);
        }

        console.log("layout data:", data);
        console.log("background mode:", backgroundMode);
    }

    public visitNoLayout(adapter: LayoutBuilderStyleAdapterNoLayout): void {
        // do nothing
    }

    public visitWithSidebar(adapter: LayoutBuilderStyleAdapterWithSidebar): void {
        this.renderer.addClass(this.document.body, adapter.layoutClass);
    }

    public visitWithSidebarV2(adapter: LayoutBuilderStyleAdapterWithSidebar): void {
        this.renderer.addClass(this.document.body, adapter.layoutClass);
    }

    public visitWithoutSidebar(adapter: LayoutBuilderStyleAdapterWithoutSidebar): void {
        // do nothing
    }

    public visitTwoColumns(adapter: LayoutBuilderStyleAdapterTwoColumns): void {
        // do nothing
    }

    private getBackgroundMode(backgroundMode: LayoutBuilderBodyBackgroundMode): string {
        const layoutBodyClass = layoutBuilderBodyClassMapper.get(backgroundMode);

        return layoutBodyClass ?? "";
    }
}
