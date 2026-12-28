import { Routes } from "@angular/router";
export const featureChatRoutes: Routes = [
    {
        path: "",
        loadComponent: () => import("./list/feature-chat-list").then((c) => c.FeatureChatList)
    },
    {
        path: "new",
        loadComponent: () => import("./new/feature-chat-new").then((c) => c.FeatureChatNew)
    }
];