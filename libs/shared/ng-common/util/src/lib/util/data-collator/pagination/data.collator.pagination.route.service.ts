import { inject, Injectable } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute, ParamMap, Router } from "@angular/router";
import { map } from "rxjs";

import { PageSizeOptions } from "../../page-size-options";
import { DataCollatorPaginationService } from "./data.collator.pagination.service";

@Injectable()
export abstract class DataCollatorPaginationRouteService extends DataCollatorPaginationService {
    private readonly activatedRoute: ActivatedRoute = inject<ActivatedRoute>(ActivatedRoute);
    private readonly router: Router = inject<Router>(Router);

    private readonly pageOptionSignal = toSignal(
        this.activatedRoute
            .queryParamMap
            .pipe(
                map((params: ParamMap) => {
                    const page = params.get("page") ?? 0;
                    const pageSize = params.get("pageSize") ?? 0;

                    return {
                        page: this.validatePage(+page),
                        pageSize: this.validatePageSize(+pageSize),
                    };
                })
            ),
        {
            initialValue: {
                page: 0,
                pageSize: PageSizeOptions.SIZE_100
            }
        });

    public override get page() {
        return this.pageOptionSignal().page;
    }

    public override get pageSize(): number {
        return this.pageOptionSignal().pageSize;
    }

    public override setPaging(page: number, pageSize: number): void {
        this.router.navigate([], {
            queryParams: {
                page: this.validatePage(page),
                pageSize: this.validatePageSize(pageSize),
            },
            queryParamsHandling: "merge",
            relativeTo: this.activatedRoute
        });
    }

    private validatePage(page: number): number {
        return Number.isInteger(page) && page > 0 ? page : 0;
    }

    private validatePageSize(pageSize: number): number {
        return Number.isInteger(pageSize) && pageSize > 0 && this.pageSizeOptions.includes(pageSize) ? pageSize : PageSizeOptions.SIZE_25;
    }
}
