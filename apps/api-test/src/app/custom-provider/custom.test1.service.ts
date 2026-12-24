import { Injectable } from "@nestjs/common";
import { CustomService } from "./custom.service.js";

@Injectable()
export class CustomTest1Service extends CustomService {
    public getData(): string {
        return "custom test1 provider";
    }
}