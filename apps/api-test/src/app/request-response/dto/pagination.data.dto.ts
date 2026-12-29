import { ApiProperty } from "@nestjs/swagger";

export class PaginationDataDto {
    @ApiProperty({ type: String })
    public page!: number;

    @ApiProperty({ type: String })
    public pageSize!: number;
}