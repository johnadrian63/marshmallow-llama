import { z } from "zod";

export const passwordValidator = z.string("PASSWORD_REQUIRED").min(12, "PASSWORD_TOO_SHORT").max(128, "PASSWORD_TOO_LONG");