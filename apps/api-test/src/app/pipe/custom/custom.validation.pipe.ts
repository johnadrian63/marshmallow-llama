import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class CustomValidationPipe implements PipeTransform {
    public transform(value: any, metadata: ArgumentMetadata) {
        if (typeof value.id === "string") {
            throw new BadRequestException("invalid user id.");
        }

        return value;
    }
}