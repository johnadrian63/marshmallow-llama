import { ApiProperty, ApiTags } from "@nestjs/swagger";
import z from "zod";

export const userResponseSchema = z.object({
    id: z.string(),
    fullName: z.string(),
    email: z.email(),
    profilePhotoUrl: z.url(),
    createdAt: z.string(),
});

@ApiTags("UserResponseDto")
export class UserResponseDto implements z.output<typeof userResponseSchema> {
    @ApiProperty({ type: String })
    public id!: string;

    @ApiProperty({ type: String })
    public fullName!: string;

    @ApiProperty({ type: String })
    public email!: string;

    @ApiProperty({ type: String })
    public profilePhotoUrl!: string;

    @ApiProperty({ type: Date })
    public createdAt!: string;
}