import { ApiProperty, ApiTags } from "@nestjs/swagger";
import { ModelResponse } from "ollama";

import { AIModelDetails } from "./ai-model-details.dto.js";

@ApiTags("AIModelResponseDto")
export class AIModelResponseDto implements ModelResponse {
    @ApiProperty({ type: String })
    public name!: string;

    @ApiProperty({ type: Date })
    public modified_at!: Date;

    @ApiProperty({ type: String })
    public model!: string;

    @ApiProperty({ type: Number })
    public size!: number;

    @ApiProperty({ type: String })
    public digest!: string;

    @ApiProperty({ type: AIModelDetails })
    public details!: AIModelDetails;

    @ApiProperty({ type: Date })
    public expires_at!: Date;

    @ApiProperty({ type: Number })
    public size_vram!: number;
}