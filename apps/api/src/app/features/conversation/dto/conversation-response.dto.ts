import z from "zod";
import { ApiProperty, ApiTags } from "@nestjs/swagger";

import { UserResponseDto, userResponseSchema } from "../../users/dto/user-response.dto.js";

export const conversationResponseSchema = z.object({
    id: z.string(),
    user: userResponseSchema,
    title: z.string(),
    aiModel: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
});

@ApiTags("ConversationResponseDto")
export class ConversationResponseDto implements z.output<typeof conversationResponseSchema> {
    @ApiProperty({ type: String })
    public id!: string;

    @ApiProperty({ type: UserResponseDto })
    public user!: UserResponseDto;

    @ApiProperty({ type: String })
    public title!: string;

    @ApiProperty({ type: String })
    public aiModel!: string;

    @ApiProperty({ type: Date })
    public createdAt!: string;

    @ApiProperty({ type: Date })
    public updatedAt!: string;
}
