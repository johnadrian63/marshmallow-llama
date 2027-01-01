import { ApiProperty, ApiTags } from "@nestjs/swagger";
import z from "zod";

export const UpdateUserRequestSchema = z.object({
    fullName: z.string("Full name is required"),
});

@ApiTags("UpdateUserRequestDto")
export class UpdateUserRequestDto implements z.input<typeof UpdateUserRequestSchema> {
    @ApiProperty({ type: String })
    public fullName!: string;
}