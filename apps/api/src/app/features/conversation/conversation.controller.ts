import { BadRequestException, Body, ConflictException, Controller, Get, Inject, Param, Post, UseFilters } from "@nestjs/common";
import { CurrentUser } from "@nestjs/authentication";
import { ApiBody, ApiParam } from "@nestjs/swagger";

import { type TUser } from "../users/user.js";
import { ConversationService } from "./conversation.service.js";
import { DataValidationPipe } from "../shared/pipes/data.validation.pipe.js";
import { HttpExceptionFilter } from "../shared/exception/filters/http.exception.filter.js";
import { CreateConversationDto, createConversationSchema } from "./dto/create.conversation.dto.js";
import { CreateConversationMessageDto, createConversationMessageSchema } from "./dto/create.conversation.message.dto.js";

@Controller("conversation")
export class ConversationController {
    constructor(
        @Inject(ConversationService) private readonly conversationService: ConversationService,
    ) { }

    @Post()
    @ApiBody({ type: CreateConversationDto })
    @UseFilters(HttpExceptionFilter)
    public async createConversation(
        @Body(new DataValidationPipe(createConversationSchema)) body: CreateConversationDto,
        @CurrentUser() user: TUser
    ) {
        const result = await this.conversationService.create(user.id, body);

        return result;
    }

    @Post(":id/message")
    @ApiParam({
        name: "id",
        type: String,
        required: true
    })
    @ApiBody({ type: CreateConversationMessageDto })
    @UseFilters(HttpExceptionFilter)
    public async createMessage(
        @Body(new DataValidationPipe(createConversationMessageSchema)) body: CreateConversationMessageDto,
        @Param("id") conversationId: string,
        @CurrentUser() user: TUser
    ) {
        try {
            const result = await this.conversationService.createMessage(user.id, conversationId, body);

            return result;
        } catch (errorResponse: any) {
            if (errorResponse.code === 11000) {
                throw new ConflictException("DUPLICATE_SEQUENCE");
            }

            throw new BadRequestException("BAD_REQUEST");
        }
    }

    @Get(":id/messages")
    @ApiParam({
        name: "id",
        type: String,
        required: true
    })
    @UseFilters(HttpExceptionFilter)
    public async getMessages(@Param("id") conversationId: string, @CurrentUser() user: TUser) {
        const result = await this.conversationService.getMessages(user.id, conversationId);

        return result;
    }

    @Get("")
    public async findAll(@CurrentUser() user: TUser) {
        return await this.conversationService.findAll(user.id);
    }
}
