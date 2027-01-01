import { Component } from "@angular/core";

@Component({
    selector: "lib-feature-chat-form-greetings",
    templateUrl: "./feature-chat-form-greetings.html"
})
export class FeatureChatFormGreetings {
    private readonly GREETING_MESSAGES = [
        "What's on your mind today?",
        "Ready when you are.",
        "What's our agenda today?",
        "What would you like to explore today?",
        "How can I help you today?",
        "Let's get started. What are we working on?",
        "What can we figure out together?",
        "What's happening today?",
        "Got something on your mind?",
        "Where shall we begin?",
        "What are we building today?",
        "I'm here. What's on your mind?",
    ] as const;

    public greet(): string {
        const messageIndex = this.randomize(0, this.GREETING_MESSAGES.length - 1);

        return this.GREETING_MESSAGES[messageIndex];
    }

    private randomize(low: number, high: number) {
        const start = Math.ceil(low);
        const end = Math.floor(high);

        return Math.floor(Math.random() * (end - start + 1)) + start;
    }
}