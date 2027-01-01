import { ApiTags, ApiProperty } from "@nestjs/swagger";
import z from "zod";

import { emailValidator } from "../../shared/validators/email.validator.js";
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH, passwordValidator } from "../../shared/validators/password.validator.js";

export const createUserRequestSchema = z.object({
    fullName: z.string("Full name is required.").min(1, "Full name is required.").trim(),
    email: emailValidator,
    password: passwordValidator
});

@ApiTags("CreateUserRequestDto")
export class CreateUserRequestDto implements z.input<typeof createUserRequestSchema> {
    @ApiProperty({ type: String, required: true })
    public fullName!: string;

    @ApiProperty({ type: String, required: true })
    public email!: string;

    @ApiProperty({ type: String, required: true, minLength: MIN_PASSWORD_LENGTH, maxLength: MAX_PASSWORD_LENGTH })
    public password!: string;
}