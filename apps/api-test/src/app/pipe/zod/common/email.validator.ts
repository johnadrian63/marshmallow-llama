import { z } from "zod";

export const emailValidator = z.email({ error: "INVALID_EMAIL_FORMAT" });