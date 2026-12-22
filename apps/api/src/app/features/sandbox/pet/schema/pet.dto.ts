import { ApiProperty } from "@nestjs/swagger";

export class PetDto {
    @ApiProperty()
    public name!: string;

    @ApiProperty()
    public age!: number | null;

    @ApiProperty()
    public species!: string;
}