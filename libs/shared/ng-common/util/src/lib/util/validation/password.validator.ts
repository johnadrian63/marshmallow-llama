import { maxLength, minLength, SchemaPath } from "@angular/forms/signals";

import { VALIDATION_RULES } from "./validation-rules";
import { requiredValidator } from "./required.validator";

export function passwordValidator(path: SchemaPath<string>) {
    requiredValidator(path, VALIDATION_RULES.password.required.message);

    minLength(path, VALIDATION_RULES.password.minLength.value, {
        message: VALIDATION_RULES.password.minLength.message,
    });

    maxLength(path, VALIDATION_RULES.password.maxLength.value, {
        message: VALIDATION_RULES.password.maxLength.message,
    });
}