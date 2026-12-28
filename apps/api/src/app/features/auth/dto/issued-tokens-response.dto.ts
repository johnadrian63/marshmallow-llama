import { IssuedTokens } from "@nestjs/authentication";
import { ApiProperty, ApiTags } from "@nestjs/swagger";


@ApiTags("IssuedTokensResponseDto")
export class IssuedTokensResponseDto implements IssuedTokens {
    @ApiProperty({ type: String })
    public refreshToken!: string;

    @ApiProperty({ type: String })
    public accessToken!: string;

    @ApiProperty({ type: String })
    public expiresIn!: number;
}