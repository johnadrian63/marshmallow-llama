import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class IdGeneratorService {
    constructor(@Inject("PREFIX") private readonly prefix: string) { }

    public generateId(): string {
        return `${this.prefix}_${randomUUID()}`;
    }
}
