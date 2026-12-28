import { z } from "zod";
import { ApiProperty, ApiTags } from "@nestjs/swagger";

import { emailValidator } from "../shared/validators/email.validator.js";
import { passwordValidator } from "../shared/validators/password.validator.js";

export const registerRequestSchema = z.object({
    fullName: z.string("FULL_NAME_REQUIRED").min(1, "FULL_NAME_REQUIRED").trim(),
    email: emailValidator,
    password: passwordValidator
});

@ApiTags(RegisterRequestDto.name)
export class RegisterRequestDto implements z.input<typeof registerRequestSchema> {
    @ApiProperty({ type: String })
    fullName!: string;

    @ApiProperty({ type: String })
    email!: string;

    @ApiProperty({ type: String })
    password!: string;
}

export const loginRequestSchema = z.object({
    email: emailValidator,
    password: passwordValidator,
});

@ApiTags(LoginRequestDto.name)
export class LoginRequestDto implements z.input<typeof loginRequestSchema> {
    @ApiProperty({ type: String, required: true })
    public email!: string;

    @ApiProperty({ type: String, required: true })
    public password!: string;
}

export const refreshTokenSchema = z.object({
    refreshToken: z.string().min(1)
});

export type RefreshTokenDto = z.infer<typeof refreshTokenSchema>;