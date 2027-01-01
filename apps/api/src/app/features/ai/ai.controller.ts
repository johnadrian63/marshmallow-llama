import { Public } from "@nestjs/authentication";
import { Controller, Get, Inject, InternalServerErrorException, UseFilters } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ApiOkResponse } from "@nestjs/swagger";
import { ListResponse, Ollama } from "ollama";
import { HttpExceptionFilter } from "@org/shared/nestjs-common/filters";

import { Env } from "../../../config.js";
import { AIModelListResponseDto } from "./dto/ai-model-list-response.dto.js";

@Controller("ai")
@Public()
export class AIController {
    private readonly ollama = new Ollama({
        host: this.configService.get("OLLAMA_API_URL"),
    });

    constructor(
        @Inject(ConfigService) private readonly configService: ConfigService<Env, true>,
    ) { }

    @Get("models")
    @ApiOkResponse({ type: AIModelListResponseDto })
    @UseFilters(HttpExceptionFilter)
    public async models(): Promise<ListResponse> {
        try {
            return await this.ollama.list();
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }
}