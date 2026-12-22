import { Route } from "@angular/router";

export const appRoutes: Route[] = [
    {
        path: "",
        redirectTo: "chat",
        pathMatch: "full",
    },
    {
        path: "chat",
        loadComponent: () => import("@org/feature-chat").then((c) => c.FeatureChat)
    },
    {
        path: "auth",
        loadChildren: () => import("@org/feature-auth").then((c) => c.featureAuthRoutes),
    },
];
