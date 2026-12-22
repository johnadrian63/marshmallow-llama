import { ApiProperty, ApiTags } from "@nestjs/swagger";

@ApiTags("PetDto")
export class PetDto {
    @ApiProperty({ type: String })
    public name!: string;

    @ApiProperty({ type: Number, required: false })
    public age!: number | null;

    @ApiProperty({ type: Number })
    public species!: string;
}