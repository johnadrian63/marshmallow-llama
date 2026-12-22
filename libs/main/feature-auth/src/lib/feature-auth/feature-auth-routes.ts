import { Routes } from "@angular/router";

export const featureAuthRoutes: Routes = [
    {
        path: "",
        redirectTo: "login",
        pathMatch: "full",
    },
    {
        path: "login",
        loadComponent: () => import("./login/feature-auth-login").then((c) => c.FeatureAuthLogin),
    },
    {
        path: "register",
        loadComponent: () => import("./register/feature-auth-register").then((c) => c.FeatureAuthRegister),
    },
];