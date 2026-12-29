import { z } from "zod";
import { ApiProperty, ApiTags } from "@nestjs/swagger";

export const refreshTokenSchema = z.object({
    refreshToken: z.string("Refresh token is required.").min(1)
});

@ApiTags("RefreshTokenDto")
export class RefreshTokenDto implements z.output<typeof refreshTokenSchema> {
    @ApiProperty({ type: String })
    public refreshToken!: string;
}