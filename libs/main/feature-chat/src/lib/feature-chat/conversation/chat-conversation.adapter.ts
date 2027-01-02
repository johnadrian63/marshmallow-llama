import { ConversationMessageResponseDto, ConversationResponseDto, UserResponseDto } from "@org/shared/contracts";

export class ConversationMessageAdapter implements ConversationMessageResponseDto {
    public get id(): string {
        return this.data.id;
    }

    public get conversation(): ConversationResponseDto {
        return this.data.conversation;
    }

    public get user(): UserResponseDto {
        return this.data.user;
    }

    public get sequence(): number {
        return this.data.sequence;
    }

    public get role(): string {
        return this.data.role;
    }

    public get content(): string {
        return this.data.content;
    }

    public get thinking(): string {
        return this.data.thinking;
    }

    public get messStatus(): string {
        return this.data.messStatus;
    }

    public get errorMessage(): string {
        return this.data.errorMessage;
    }

    public get aiModel(): string {
        return this.data.aiModel;
    }

    public get createdAt(): string {
        return this.data.createdAt;
    }

    public get updatedAt(): string {
        return this.data.updatedAt;
    }

    constructor(
        private readonly data: ConversationMessageResponseDto
    ) { }
}