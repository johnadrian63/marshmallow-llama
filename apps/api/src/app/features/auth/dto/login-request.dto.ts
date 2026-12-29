import { ApiTags, ApiProperty } from "@nestjs/swagger";
import z from "zod";
import { emailValidator } from "../../shared/validators/email.validator.js";

export const loginRequestSchema = z.object({
    email: emailValidator,
    password: z.string("Password is required."),
});

@ApiTags("LoginRequestDto")
export class LoginRequestDto implements z.input<typeof loginRequestSchema> {
    @ApiProperty({ type: String, required: true })
    public email!: string;

    @ApiProperty({ type: String, required: true })
    public password!: string;
}
