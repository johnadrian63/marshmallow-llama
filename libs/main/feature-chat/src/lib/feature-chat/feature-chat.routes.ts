import { Routes } from "@angular/router";

export const featureChatRoutes: Routes = [
    {
        path: "",
        loadComponent: () => import("./conversation/feature-chat-conversation").then((c) => c.FeatureChatConversation),
    },
    {
        path: "new",
        loadComponent: () => import("./new/feature-chat-new").then((c) => c.FeatureChatNew),
    },
    {
        path: "",
        outlet: "sidebar",
        loadComponent: () => import("./history/feature-chat-history").then((c) => c.FeatureChatHistory),
    }
];