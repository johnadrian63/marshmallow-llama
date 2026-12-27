import { z } from "zod";

export const emailValidator = z.email("INVALID_EMAIL_FORMAT").min(1, "EMAIL_REQUIRED");