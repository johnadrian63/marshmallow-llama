import { Route } from "@angular/router";
import { MAIN_LAYOUT } from "@org/main/layout";
import { authenticationGuard } from "@org/shared/ng-common/authentication";

export const appRoutes: Route[] = [
    {
        path: "",
        redirectTo: "chat",
        pathMatch: "full",
    },
    {
        path: "chat",
        loadChildren: () => import("@org/main/feature-chat").then((c) => c.featureChatRoutes),
        canActivate: [authenticationGuard],
        data: {
            layout: MAIN_LAYOUT
        }
    },
    {
        path: "auth",
        loadChildren: () => import("@org/main/feature-auth").then((c) => c.featureAuthRoutes),
    },
    {
        path: "profile",
        loadComponent: () => import("@org/main/feature-profile").then((c) => c.FeatureProfile),
        data: {
            layout: MAIN_LAYOUT
        },
    },
    {
        path: "policy",
        loadChildren: () => import("@org/main/feature-policy").then((c) => c.featurePolicyRoutes),
        data: {
            layout: MAIN_LAYOUT
        }
    },
    {
        path: "",
        outlet: "sidebar",
        loadComponent: () => import("@org/main/feature-chat").then((c) => c.FeatureChatSidebar),
    }
];
