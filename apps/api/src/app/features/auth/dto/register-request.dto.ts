import { ApiTags, ApiProperty } from "@nestjs/swagger";
import z from "zod";

import { emailValidator } from "../../shared/validators/email.validator.js";
import { passwordValidator } from "../../shared/validators/password.validator.js";

export const registerRequestSchema = z.object({
    fullName: z.string("FULL_NAME_REQUIRED").min(1, "FULL_NAME_REQUIRED").trim(),
    email: emailValidator,
    password: passwordValidator
});

@ApiTags("RegisterRequestDto")
export class RegisterRequestDto implements z.input<typeof registerRequestSchema> {
    @ApiProperty({ type: String })
    public fullName!: string;

    @ApiProperty({ type: String })
    public email!: string;

    @ApiProperty({ type: String })
    public password!: string;
}