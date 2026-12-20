import { Controller, Get } from "@nestjs/common";

@Controller()
export class ChatController {
    @Get()
    public index() {
        return "chat->index";
    }
}