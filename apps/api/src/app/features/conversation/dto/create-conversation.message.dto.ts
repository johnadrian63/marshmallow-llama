import { ApiProperty, ApiTags } from "@nestjs/swagger";
import z from "zod";

export const createConversationMessageSchema = z.object({
    content: z.string("Content is required"),
});

@ApiTags("CreateConversationMessageDto")
export class CreateConversationMessageDto implements z.input<typeof createConversationMessageSchema> {
    @ApiProperty({ type: String, required: true })
    public content!: string;

    @ApiProperty({ type: String, required: false })
    public aiModel: string | undefined;
}