import { ApiProperty, ApiTags } from "@nestjs/swagger";
import z from "zod";

export const userUpdateRequestSchema = z.object({
    fullName: z.string("Full name is required"),
});

@ApiTags("UserUpdateRequestDto")
export class UserUpdateRequestDto implements z.input<typeof userUpdateRequestSchema> {
    @ApiProperty({ type: String })
    public fullName!: string;
}