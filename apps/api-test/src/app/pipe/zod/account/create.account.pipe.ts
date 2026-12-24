import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { ZodError, ZodType } from "zod";

@Injectable()
export class CreateAccountPipe implements PipeTransform {
    constructor(private readonly schema: ZodType) { }

    public transform(value: unknown) {
        try {
            const result = this.schema.parse(value);

            return result;
        } catch (errorResponse) {
            if (errorResponse instanceof ZodError) {
                const errors: string[] = [];

                for (const error of errorResponse.issues) {
                    errors.push(error.message);
                }

                throw new BadRequestException({
                    message: errors
                });
            }

            throw errorResponse;
        }
    }
}