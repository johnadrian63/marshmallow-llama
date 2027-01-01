import { ApiTags, ApiProperty } from "@nestjs/swagger";
import z from "zod";

import { emailValidator } from "../../shared/validators/email.validator.js";

export const loginUserRequestSchema = z.object({
    email: emailValidator,
    password: z.string("Password is required."),
});

@ApiTags("LoginUserRequestDto")
export class LoginUserRequestDto implements z.input<typeof loginUserRequestSchema> {
    @ApiProperty({ type: String, required: true })
    public email!: string;

    @ApiProperty({ type: String, required: true })
    public password!: string;
}
