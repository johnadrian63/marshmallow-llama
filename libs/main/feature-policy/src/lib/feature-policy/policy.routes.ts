import { Routes } from "@angular/router";

import { PolicyPrivacy } from "./privacy-policy/policy-privacy";
import { PolicyTermsOfService } from "./terms-of-service/policy-terms-of-service";

export const policyRoutes: Routes = [
    {
        path: "",
        redirectTo: "terms-of-service",
        pathMatch: "full",
    },
    {
        path: "privacy",
        component: PolicyPrivacy
    },
    {
        path: "terms-of-service",
        component: PolicyTermsOfService,
    },
];