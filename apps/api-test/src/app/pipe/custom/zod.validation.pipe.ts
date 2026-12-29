import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { ZodError, ZodType } from "zod";

@Injectable()
export class ZodValidationPipe implements PipeTransform {
    constructor(private readonly schema: ZodType) { }

    public transform(value: unknown, metadata: ArgumentMetadata) {
        try {
            const parsedValue = this.schema.parse(value);

            return parsedValue;
        } catch (response) {
            if (response instanceof ZodError) {
                // zod error
                console.log("errors", response.issues);
                console.log("metadata", metadata);
            }

            throw new BadRequestException("Validation failed.");
        }
    }
}