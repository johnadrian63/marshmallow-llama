import { Routes } from "@angular/router";

import { FeaturePolicyPrivacy } from "./privacy-policy/feature-policy-privacy";
import { FeaturePolicyTermsOfService } from "./terms-of-service/feature-policy-terms-of-service";

export const featurePolicyRoutes: Routes = [
    {
        path: "",
        redirectTo: "terms-of-service",
        pathMatch: "full",
    },
    {
        path: "privacy",
        component: FeaturePolicyPrivacy
    },
    {
        path: "terms-of-service",
        component: FeaturePolicyTermsOfService,
    },
];