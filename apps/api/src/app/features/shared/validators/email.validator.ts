import { z } from "zod";

export const emailValidator = z.email("Invalid email format.").min(1, "Email is required.");