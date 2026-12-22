import { ApiProperty } from "@nestjs/swagger";

export class PetDto {
    @ApiProperty({ type: String })
    public name!: string;

    @ApiProperty({ type: Number, required: false })
    public age!: number | null;

    @ApiProperty({ type: Number })
    public species!: string;
}