import { BadRequestException, Inject, Injectable, PipeTransform } from "@nestjs/common";
import { ZodError, ZodType } from "zod";

@Injectable()
export class DataValidationPipe implements PipeTransform {
    constructor(
        @Inject(ZodType) private readonly schema: ZodType
    ) { }

    public transform(value: unknown) {
        try {
            return this.schema.parse(value);
        } catch (errorResponse: unknown) {
            if (errorResponse instanceof ZodError) {
                const errors: string[] = [];

                for (const error of errorResponse.issues) {
                    errors.push(error.message);
                }

                throw new BadRequestException({
                    errors
                });
            }

            throw errorResponse;
        }
    }
}