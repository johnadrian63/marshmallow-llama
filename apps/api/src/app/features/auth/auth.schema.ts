import { z } from "zod";

import { emailValidator } from "../shared/validators/email.validator.js";
import { passwordValidator } from "../shared/validators/password.validator.js";

export const signUpSchema = z.object({
    fullName: z.string("FULL_NAME_REQUIRED").min(1, "FULL_NAME_REQUIRED").trim(),
    email: emailValidator,
    password: passwordValidator
});

export type SignUpDto = z.infer<typeof signUpSchema>;

export const signInSchema = z.object({
    email: emailValidator,
    password: passwordValidator,
});

export type SignInDto = z.infer<typeof signInSchema>;

export const refreshTokenSchema = z.object({
    refreshToken: z.string().min(1)
});

export type RefreshTokenDto = z.infer<typeof refreshTokenSchema>;