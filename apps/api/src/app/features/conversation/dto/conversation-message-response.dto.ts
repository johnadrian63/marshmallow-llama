import z from "zod";
import { ApiProperty, ApiTags } from "@nestjs/swagger";

import { UserResponseDto, userResponseSchema } from "../../users/dto/user-response.dto.js";
import type { MessageRole, MessageStatus } from "../entities/conversation.message.schema.js";
import { ConversationResponseDto, conversationResponseSchema } from "./conversation-response.dto.js";

export const conversationMessageResponseSchema = z.object({
    id: z.string(),
    conversation: conversationResponseSchema,
    user: userResponseSchema,
    sequence: z.number(),
    role: z.enum(["user", "assistant", "system"]),
    content: z.string(),
    thinking: z.string(),
    messStatus: z.enum(["streaming", "complete", "stopped", "error"]),
    errorMessage: z.string(),
    aiModel: z.string(),
    createdAt: z.string(),
});

@ApiTags("ConversationMessageResponseDto")
export class ConversationMessageResponseDto implements z.output<typeof conversationMessageResponseSchema> {
    @ApiProperty({ type: String })
    public id!: string;

    @ApiProperty({ type: ConversationResponseDto })
    public conversation!: ConversationResponseDto;

    @ApiProperty({ type: UserResponseDto })
    public user!: UserResponseDto;

    @ApiProperty({ type: Number })
    public sequence!: number;

    @ApiProperty({ type: String, example: "assistant|user|system" })
    public role!: MessageRole;

    @ApiProperty({ type: String })
    public content!: string;

    @ApiProperty({ type: String })
    public thinking!: string;

    @ApiProperty({ type: String })
    public messStatus!: MessageStatus;

    @ApiProperty({ type: String, example: "streaming|complete|stopped|error" })
    public errorMessage!: string;

    @ApiProperty({ type: String })
    public aiModel!: string;

    @ApiProperty({ type: Date })
    public createdAt!: string;

    @ApiProperty({ type: Date })
    public updatedAt!: string;
}