import { Injectable } from "@nestjs/common";

@Injectable()
export abstract class CustomService {
    public abstract getData(): string;
}