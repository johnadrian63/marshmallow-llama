import { Public } from "@nestjs/authentication";
import { Controller, Get, Inject, InternalServerErrorException, UseFilters } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ListResponse, Ollama } from "ollama";

import { Env } from "../../../config.js";
import { HttpExceptionFilter } from "../shared/exception/filters/http.exception.filter.js";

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
    @UseFilters(HttpExceptionFilter)
    public async models(): Promise<ListResponse> {
        try {
            return await this.ollama.list();
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }
}