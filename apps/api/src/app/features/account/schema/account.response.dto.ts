import { ApiProperty, ApiTags } from "@nestjs/swagger";

@ApiTags("AccountResponseDto")
export class AccountResponseDto {
    @ApiProperty({ type: String, required: true })
    public fullName!: string;

    @ApiProperty({ type: String, required: true })
    public email!: string;
 
    @ApiProperty({ type: Date })
    public createdAt!: string;
}