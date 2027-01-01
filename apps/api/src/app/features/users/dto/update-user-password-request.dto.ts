import { ApiProperty, ApiTags } from "@nestjs/swagger";
import z from "zod";

import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH, passwordValidator } from "../../shared/validators/password.validator.js";

export const updateUserPasswordRequestSchema = z.object({
    currentPassword: passwordValidator,
    newPassword: passwordValidator,
});

@ApiTags("UpdateUserPasswordRequestDto")
export class UpdateUserPasswordRequestDto implements z.input<typeof updateUserPasswordRequestSchema> {
    @ApiProperty({ type: String, required: true })
    public currentPassword!: string;

    @ApiProperty({ type: String, required: true, minLength: MIN_PASSWORD_LENGTH, maxLength: MAX_PASSWORD_LENGTH })
    public newPassword!: string;
}