import { Routes } from "@angular/router";

export const featureChatRoutes: Routes = [
    {
        path: "",
        pathMatch: "prefix",
        loadComponent: () => import("./form/chat-form").then((c) => c.ChatForm),
    },
    {
        path: ":id",
        loadComponent: () => import("./conversation/chat-conversation").then((c) => c.ChatConversation),
    },
];