import { Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
@ApiTags("Chats")
@Controller()
export class ChatController {
    @Get()
    public index() {
        return "chat->index";
    }
}