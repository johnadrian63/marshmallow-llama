import { Route } from "@angular/router";
import { LAYOUT_HEADER_ONLY, LAYOUT_WITH_SIDEBAR } from "@org/main/layout";
import { authenticationGuard, currentUserResolver } from "@org/shared/ng-common/authentication";

export const appRoutes: Route[] = [
    {
        path: "",
        children: [
            {
                path: "",
                redirectTo: "chat",
                pathMatch: "full",
            },
            {
                path: "chat",
                loadChildren: () => import("@org/main/feature-chat").then((c) => c.featureChatRoutes),
                data: {
                    layout: LAYOUT_WITH_SIDEBAR
                }
            },
            {
                path: "profile",
                loadComponent: () => import("@org/main/feature-user-profile").then((c) => c.UserProfile),
                data: {
                    layout: LAYOUT_WITH_SIDEBAR
                },
            },
            {
                path: "",
                outlet: "sidebar",
                loadComponent: () => import("@org/main/feature-sidebar").then((c) => c.Sidebar),
            }
        ],
        canActivate: [authenticationGuard],
        resolve: {
            currentUser: currentUserResolver
        }
    },
    {
        path: "auth",
        loadChildren: () => import("@org/main/feature-auth").then((c) => c.featureAuthRoutes),
    },
    {
        path: "policy",
        loadChildren: () => import("@org/main/feature-policy").then((c) => c.policyRoutes),
        data: {
            layout: LAYOUT_HEADER_ONLY
        },
    },
];
