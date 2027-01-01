import { email, SchemaPath } from "@angular/forms/signals";

import { VALIDATION_RULES } from "./validation-rules";
import { requiredValidator } from "./required.validator";

export function emailValidator(path: SchemaPath<string>) {
    email(path, {
        message: VALIDATION_RULES.email.format.message,
    });

    requiredValidator(path, VALIDATION_RULES.email.required.message);
}