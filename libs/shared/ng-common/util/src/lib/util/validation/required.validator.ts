import { required, SchemaPath } from "@angular/forms/signals";

import { VALIDATION_RULES } from "./validation-rules";

export function requiredValidator(path: SchemaPath<string | boolean>, message: string) {
    required(path, {
        message: message ? message : VALIDATION_RULES.common.required.message
    });
}