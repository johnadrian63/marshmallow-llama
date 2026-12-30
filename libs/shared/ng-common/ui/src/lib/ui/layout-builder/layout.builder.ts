import { Component, DOCUMENT, inject, OnInit, Renderer2, signal, WritableSignal } from "@angular/core";
import { ActivatedRoute, Data, NavigationEnd, Event, Router } from "@angular/router";
import { filter, map, switchMap } from "rxjs";

import { LayoutStyleVisitor } from "./style";
import { LayoutBuilderService } from "./layout.builder.service";
import { LayoutBuilderStyle } from "./style/layout.builder.style";

@Component({
    template: "",
})
export abstract class LayoutBuilder implements OnInit {
    public readonly data: WritableSignal<Data | null> = signal<Data | null>(null);

    private readonly layoutBuilderService: LayoutBuilderService = inject(LayoutBuilderService);
    private readonly document: Document = inject(DOCUMENT);
    private readonly renderer: Renderer2 = inject(Renderer2);
    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private readonly router: Router = inject(Router);

    public ngOnInit(): void {
        this.layoutBuilderService.init();

        this.router
            .events
            .pipe(
                filter((event: Event) => event instanceof NavigationEnd),
                map(() => this.activatedRoute),
                map((route: ActivatedRoute) => {
                    while (route.firstChild) {
                        route = route.firstChild;
                    }

                    return route;
                }),
                filter((route: ActivatedRoute) => {
                    return ["primary"].includes(route.outlet);
                }),
                switchMap((route: ActivatedRoute) => route.data)
            )
            .subscribe((data: Data) => {
                const currentData = this.data();

                let layoutStyle = LayoutBuilderStyle.NO_LAYOUT;

                const currentLayout = data["layout"];

                if (currentLayout && currentData && currentData["layout"] != currentLayout) {
                    this.data.set(data);

                    if (this.layoutBuilderService.hasLayoutStyle(currentLayout)) {
                        layoutStyle = currentLayout;
                    }
                } else {
                    this.data.set({
                        layout: LayoutBuilderStyle.NO_LAYOUT,
                        ...data
                    });
                }

                const layoutStyleAdapterModel = this.layoutBuilderService.getLayoutStyle(layoutStyle);

                if (layoutStyleAdapterModel) {
                    const layoutStyleAdapter = new layoutStyleAdapterModel();
                    const layoutStyleVisitor = new LayoutStyleVisitor(this.renderer, this.document, data);

                    layoutStyleAdapter.accept(layoutStyleVisitor);
                }
            });
    }
}
