import { Routes } from "@angular/router";

import { authRoutes } from "./auth/auth.routes";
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
        path: "auth",
        children: [
            ...authRoutes
        ]
    },
    {
        path: "sandbox",
        children: [
            ...sandboxRoutes
        ]
    },
];
