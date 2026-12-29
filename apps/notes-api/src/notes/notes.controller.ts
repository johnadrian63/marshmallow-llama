import { CurrentUser } from "@nestjs/authentication";
import { Body, Controller, Delete, Get, HttpCode, Inject, Param, Patch, Post, Query } from "@nestjs/common";
import { z } from "zod";

import { NotesService } from "./notes.service.js";
import { type CreateNoteDto, createNoteSchema, type ListNotesQuery, type UpdateNoteDto, listNotesQuerySchema, updateNotesSchema } from "./notes.schema.js";

const noteId = { schema: z.uuid() };

@Controller("notes")
export class NotesController {
    constructor(
        @Inject(NotesService) private readonly notesService: NotesService
    ) { }

    @Get()
    public findAll(@CurrentUser("id") userId: string, @Query({ schema: listNotesQuerySchema }) query: ListNotesQuery) {
        return this.notesService.findAll(userId, query);
    }

    @Get(":id")
    findOne(@CurrentUser("id") userId: string, @Param("id", noteId) id: string) {
        return this.notesService.findOne(userId, id);
    }

    @Post()
    public create(@CurrentUser("id") userId: string, @Body({ schema: createNoteSchema }) dto: CreateNoteDto) {
        return this.notesService.create(userId, dto);
    }

    @Patch(":id")
    public update(
        @CurrentUser("id") userId: string,
        @Param("id", noteId) id: string,
        @Body({ schema: updateNotesSchema }) dto: UpdateNoteDto
    ) {
        return this.notesService.update(userId, id, dto);
    }

    @Delete(":id")
    @HttpCode(204)
    public remove(@CurrentUser("id") userId: string, @Param("id", noteId) id: string) {
        return this.notesService.remove(userId, id);
    }
}