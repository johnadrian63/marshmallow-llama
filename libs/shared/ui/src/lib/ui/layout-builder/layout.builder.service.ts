import { ComponentRef, inject, Injectable, Type, ViewContainerRef } from "@angular/core";
import { Data } from "@angular/router";

import { LayoutBuilderContextService, LayoutBuilderStyle, LayoutBuilderStyleAbstractComponent } from "./style";
import { LayoutBuilderStyleAdapterAbstract } from "./style/adapter/layout.builder.style.adapter.abstract";
import { LayoutBuilderStyleAdapterNoLayout } from "./style/adapter/layout.builder.style.adapter.no.layout";
import { LayoutBuilderStyleAdapterTwoColumns } from "./style/adapter/layout.builder.style.adapter.two.columns";
import { LayoutBuilderStyleAdapterWithSidebar } from "./style/adapter/layout.builder.style.adapter.with.sidebar";
import { LayoutBuilderStyleNoLayoutComponent } from "./style/no-layout/layout.builder.style.no.layout.component";
import { LayoutBuilderStyleAdapterWithoutSidebar } from "./style/adapter/layout.builder.style.adapter.without.sidebar";
import { LayoutBuilderStyleTwoColumnsComponent } from "./style/two-columns/layout.builder.style.two.columns.component";
import { LayoutBuilderStyleWithSidebarComponent } from "./style/with-sidebar/layout.builder.style.with.sidebar.component";
import { LayoutBuilderStyleWithoutSidebarComponent } from "./style/without-sidebar/layout.builder.style.without.sidebar.component";

@Injectable()
export abstract class LayoutBuilderService {
    private readonly layoutStyleAdapterMapper: Map<keyof typeof LayoutBuilderStyle | string, Type<LayoutBuilderStyleAdapterAbstract>> = new Map<keyof typeof LayoutBuilderStyle | string, Type<LayoutBuilderStyleAdapterAbstract>>([
        [LayoutBuilderStyle.NO_LAYOUT, LayoutBuilderStyleAdapterNoLayout],
        [LayoutBuilderStyle.WITH_SIDEBAR, LayoutBuilderStyleAdapterWithSidebar],
        [LayoutBuilderStyle.WITHOUT_SIDEBAR, LayoutBuilderStyleAdapterWithoutSidebar],
        [LayoutBuilderStyle.TWO_COLUMNS, LayoutBuilderStyleAdapterTwoColumns]
    ]);
    private readonly layoutRendererMapper: Map<keyof typeof LayoutBuilderStyle | string, Type<LayoutBuilderStyleAbstractComponent>> = new Map<keyof typeof LayoutBuilderStyle | string, Type<LayoutBuilderStyleAbstractComponent>>([
        [LayoutBuilderStyle.NO_LAYOUT, LayoutBuilderStyleNoLayoutComponent],
        [LayoutBuilderStyle.WITH_SIDEBAR, LayoutBuilderStyleWithSidebarComponent],
        [LayoutBuilderStyle.WITHOUT_SIDEBAR, LayoutBuilderStyleWithoutSidebarComponent],
        [LayoutBuilderStyle.TWO_COLUMNS, LayoutBuilderStyleTwoColumnsComponent]
    ]);
    private previousLayout: keyof typeof LayoutBuilderStyle | null = null;
    private readonly layoutStyleContextService: LayoutBuilderContextService = inject(LayoutBuilderContextService);

    public abstract init(): void;

    public hasLayoutStyle(layoutStyle: keyof typeof LayoutBuilderStyle): boolean {
        return this.layoutStyleAdapterMapper.has(layoutStyle);
    }

    public getLayoutStyle(layoutStyle: keyof typeof LayoutBuilderStyle): Type<LayoutBuilderStyleAdapterAbstract> | undefined {
        return this.layoutStyleAdapterMapper.get(layoutStyle);
    }

    public handle(vcr: ViewContainerRef, data: Data, layout: LayoutBuilderStyle): void {
        const component = this.layoutRendererMapper.get(layout);

        console.log(`using layout "${layout}"`);

        if (this.previousLayout != layout) {
            vcr.clear();

            this.previousLayout = layout;

            console.warn("destroying layout", this.previousLayout);

            if (component) {
                const componentRef = vcr.createComponent(component);

                componentRef.setInput("data", data);

                componentRef.changeDetectorRef.detectChanges();
            }

            this.layoutStyleContextService.initialize();
        }
    }

    protected registerLayoutRenderer(layoutStyle: string, layout: Type<LayoutBuilderStyleAbstractComponent>): void {
        const renderer = this.layoutRendererMapper.get(layoutStyle);

        if (renderer) {
            throw new Error("Layout is already registered.");
        }

        this.layoutRendererMapper.set(layoutStyle, layout);
    }
}