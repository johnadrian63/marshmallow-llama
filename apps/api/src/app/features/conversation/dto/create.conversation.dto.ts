import { ApiProperty, ApiTags } from "@nestjs/swagger";
import z from "zod";

export const createConversationSchema = z.object({
    title: z.string("TITLE_REQUIRED").max(200),
    aiModel: z.string().optional(),
});

@ApiTags("CreateConversationDto")
export class CreateConversationDto implements z.input<typeof createConversationSchema> {
    @ApiProperty({ type: String, required: true, maximum: 100 })
    public title!: string;

    @ApiProperty({ type: String, required: false })
    public aiModel: string | undefined;
}