import { ApiProperty, ApiTags } from "@nestjs/swagger";
import z from "zod";

import { type MessageRole, type MessageStatus } from "../../../database/conversation.message.schema.js";

export const createConversationMessageSchema = z.object({
    sequence: z.number("Sequence is required"),
    role: z.enum(["user", "assistant", "system"], "ROLE_INVALID"),
    content: z.string("Content is required"),
    thinking: z.string("Thinking is required"),
    // messStatus: z.enum(["streaming", "complete", "stopped", "error"], "MESSAGE_STATUS_INVALID"),
    errorMessage: z.string().optional(),
    aiModel: z.string().optional(),
});

@ApiTags("CreateConversationMessageDto")
export class CreateConversationMessageDto implements z.input<typeof createConversationMessageSchema> {
    @ApiProperty({ type: Number, required: true })
    public sequence!: number;

    @ApiProperty({ type: String, required: true, example: "assistant|user|system" })
    public role!: MessageRole;

    @ApiProperty({ type: String, required: true })
    public content!: string;

    @ApiProperty({ type: String, required: true })
    public thinking!: string;

    // @ApiProperty({ type: String, example: "streaming|complete|stopped|error" })
    // public messStatus!: MessageStatus;

    @ApiProperty({ type: String, required: false })
    public errorMessage!: string;

    @ApiProperty({ type: String, required: false })
    public aiModel: string | undefined;
}