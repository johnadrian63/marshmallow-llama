import { ApiProperty } from "@nestjs/swagger";

export class CreateAccountDto {
    @ApiProperty({ type: String, required: true })
    public fullName!: string;

    @ApiProperty({ type: String, required: true })
    public email!: string;

    @ApiProperty({ type: String, required: true })
    public password!: string;
}