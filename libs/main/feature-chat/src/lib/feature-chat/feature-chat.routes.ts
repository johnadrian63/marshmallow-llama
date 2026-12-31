import { Routes } from "@angular/router";

export const featureChatRoutes: Routes = [
    {
        path: "",
        pathMatch: "prefix",
        loadComponent: () => import("./form/feature-chat-form").then((c) => c.FeatureChatForm),
    },
    {
        path: ":id",
        loadComponent: () => import("./conversation/messages/feature-chat-messages").then((c) => c.FeatureChatMessages),
    },
];