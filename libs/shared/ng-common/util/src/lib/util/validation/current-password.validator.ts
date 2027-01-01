import { SchemaPath } from "@angular/forms/signals";
import { requiredValidator } from "./required.validator";
import { VALIDATION_RULES } from "./validation-rules";

export function currentPasswordValidator(path: SchemaPath<string>) {
    requiredValidator(path, VALIDATION_RULES.password.required.message);
}