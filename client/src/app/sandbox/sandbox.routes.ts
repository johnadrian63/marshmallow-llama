import { Routes } from "@angular/router";

export const sandboxRoutes: Routes = [
    {
        path: "",
        redirectTo: "pet",
        pathMatch: "full"
    },
    {
        path: "pet",
        loadComponent: () => import("./pet/pet").then((c) => c.Pet),
    },
];