import { z } from "zod";

import { nameValidator } from "./name.validator.js";
import { ageValidator } from "../common/age.validator.js";
import { emailValidator } from "../common/email.validator.js";

export const createAccountSchema = z.object({
    name: nameValidator,
    email: emailValidator,
    age: ageValidator,
});

export type CreateAccountDto = z.infer<typeof createAccountSchema>;