import { Routes } from "@angular/router";

import { sandboxRoutes } from "./sandbox/sandbox.routes";

export const routes: Routes = [
    {
        path: "",
        redirectTo: "chat",
        pathMatch: "full"
    },
    {
        path: "chat",
        loadComponent: () => import("./chat/chat").then((c) => c.Chat),
    },
    {
        path: "login",
        loadComponent: () => import("./auth/auth").then((c) => c.Auth),
    },
    {
        path: "sandbox",
        children: [
            ...sandboxRoutes
        ]
    },
];
