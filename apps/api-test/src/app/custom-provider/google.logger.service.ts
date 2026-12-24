import { Injectable } from "@nestjs/common";
import { LoggerService } from "./logger.service.js";

@Injectable()
export class GoogleLoggerService extends LoggerService {
    public override getData(): string {
        return "data from logger service";
    }
}