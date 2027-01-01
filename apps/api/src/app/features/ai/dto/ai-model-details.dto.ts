import { ApiProperty, ApiTags } from "@nestjs/swagger";
import { ModelDetails } from "ollama";

@ApiTags("AIModelDetails")
export class AIModelDetails implements ModelDetails {
    @ApiProperty({ type: String })
    public parent_model!: string;

    @ApiProperty({ type: String })
    public format!: string;

    @ApiProperty({ type: String })
    public family!: string;

    @ApiProperty({ type: [String] })
    public families!: string[];

    @ApiProperty({ type: String })
    public parameter_size!: string;

    @ApiProperty({ type: String })
    public quantization_level!: string;
}