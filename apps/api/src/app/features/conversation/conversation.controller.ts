import { Body, Controller, Get, Inject, Post, UseFilters } from "@nestjs/common";
import { CurrentUser } from "@nestjs/authentication";

import { type TUser } from "../users/user.js";
import { ConversationService } from "./conversation.service.js";
import { DataValidationPipe } from "../shared/pipes/data.validation.pipe.js";
import { HttpExceptionFilter } from "../shared/exception/filters/http.exception.filter.js";
import { CreateConversationDto, createConversationSchema } from "./dto/create.conversation.dto.js";

@Controller("conversation")
export class ConversationController {
    constructor(
        @Inject(ConversationService) private readonly conversationService: ConversationService,
    ) { }

    @Post()
    @UseFilters(HttpExceptionFilter)
    public async createConversation(
        @Body(new DataValidationPipe(createConversationSchema)) body: CreateConversationDto,
        @CurrentUser() user: TUser
    ) {
        const result = await this.conversationService.create(user.id, body);

        return result;
    }

    @Get("")
    public async findAll(@CurrentUser() user: TUser) {
        return await this.conversationService.findAll(user.id);
    }
}
