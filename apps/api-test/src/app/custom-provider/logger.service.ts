import { Injectable } from "@nestjs/common";

@Injectable()
export abstract class LoggerService {
    public abstract getData(): string;
}