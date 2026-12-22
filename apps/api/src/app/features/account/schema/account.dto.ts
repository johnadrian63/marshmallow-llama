import { ApiProperty } from "@nestjs/swagger";

export class CreateAccountDto {
    @ApiProperty({ required: true })
    public fullName!: string;

    @ApiProperty({ required: true })
    public email!: string;

    @ApiProperty({ required: true })
    public password!: string;
}