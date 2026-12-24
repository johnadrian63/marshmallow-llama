import { z } from "zod";

export const ageValidator = z.number("INVALID_AGE").positive("INVALID_AGE");