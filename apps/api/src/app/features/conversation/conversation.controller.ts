import { Body, Controller, Get, Inject, Param, Post, UseFilters } from "@nestjs/common";
import { CurrentUser } from "@nestjs/authentication";
import { ApiBody, ApiOkResponse, ApiParam } from "@nestjs/swagger";
import { HttpExceptionFilter } from "@org/shared/nestjs-common/filters";
import { DataValidationPipe } from "@org/libs/shared/nestjs-common/pipes";

import { type TUser } from "../users/user.js";
import { ConversationService } from "./conversation.service.js";
import { ConversationResponseDto } from "./dto/conversation-response.dto.js";
import { ConversationMessageResponseDto } from "./dto/conversation-message-response.dto.js";
import { CreateConversationDto, createConversationSchema } from "./dto/create-conversation.dto.js";
import { CreateConversationMessageDto, createConversationMessageSchema } from "./dto/create-conversation.message.dto.js";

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
        return await this.conversationService.create(user.id, body);
    }

    @Post(":id/messages")
    @ApiParam({ name: "id", type: String, required: true })
    @ApiBody({ type: CreateConversationMessageDto })
    @UseFilters(HttpExceptionFilter)
    public async createMessage(
        @Body(new DataValidationPipe(createConversationMessageSchema)) body: CreateConversationMessageDto,
        @Param("id") conversationId: string,
        @CurrentUser("id") userId: string
    ) {
        return await this.conversationService.createMessage(userId, conversationId, body);
    }

    @Get(":id/messages")
    @ApiParam({ name: "id", type: String, required: true })
    @ApiOkResponse({ type: [ConversationMessageResponseDto] })
    @UseFilters(HttpExceptionFilter)
    public async getMessages(@Param("id") conversationId: string, @CurrentUser() user: TUser): Promise<ConversationMessageResponseDto[]> {
        const result = await this.conversationService.getMessages(user.id, conversationId);

        return result;
    }

    @Get(":id")
    @ApiParam({ name: "id", type: String, required: true })
    @ApiOkResponse({ type: ConversationResponseDto })
    @UseFilters(HttpExceptionFilter)
    public async getConversation(@Param("id") conversationId: string, @CurrentUser("id") userId: string): Promise<ConversationResponseDto | null> {
        return await this.conversationService.getUserConversation(conversationId, userId);
    }

    @Get()
    @ApiOkResponse({ type: [ConversationResponseDto] })
    @UseFilters(HttpExceptionFilter)
    public async findAll(@CurrentUser() user: TUser) {
        return await this.conversationService.getConversations(user.id);
    }
}
