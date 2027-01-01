import { ApiProperty, ApiTags } from "@nestjs/swagger";
import { ListResponse, ModelResponse } from "ollama";

import { AIModelResponseDto } from "./ai-model-response.dto.js";

@ApiTags("AIModelListResponseDto")
export class AIModelListResponseDto implements ListResponse {
    @ApiProperty({ type: [AIModelResponseDto] })
    public models!: ModelResponse[];
}