import { ApiProperty, ApiTags } from "@nestjs/swagger";

@ApiTags("CreateAccountDto")
export class CreateAccountDto {
    @ApiProperty({ type: String, required: true })
    public fullName!: string;

    @ApiProperty({ type: String, required: true })
    public email!: string;

    @ApiProperty({ type: String, required: true })
    public password!: string;

    @ApiProperty({ type: Date })
    public dateCreated!: string;
}