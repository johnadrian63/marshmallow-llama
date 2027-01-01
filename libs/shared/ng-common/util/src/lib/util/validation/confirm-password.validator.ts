import { SchemaPath, validate } from "@angular/forms/signals";

import { VALIDATION_RULES } from "./validation-rules";
import { requiredValidator } from "./required.validator";

export function confirmPasswordValidator(password: SchemaPath<string>, confirmPassword: SchemaPath<string>) {
    requiredValidator(confirmPassword, VALIDATION_RULES.confirmPassword.required.message);

    validate(confirmPassword, ({ value, valueOf }) => {
        const confirmPassword = value();

        if (confirmPassword !== valueOf(password)) {
            return {
                kind: "passwordMismatch",
                message: VALIDATION_RULES.confirmPassword.mismatch.message
            };
        }

        return null;
    });
}