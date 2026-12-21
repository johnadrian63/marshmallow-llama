import { Routes } from "@angular/router";

export const sandboxRoutes: Routes = [
    {
        path: "",
        redirectTo: "pet-form",
        pathMatch: "full"
    },
    {
        path: "pet-form",
        loadComponent: () => import("./pet-form/pet.form").then((c) => c.PetForm),
    },
];