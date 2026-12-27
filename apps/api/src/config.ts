import { z } from "zod";

export const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().default(3000),
    JWT_SECRET: z.string().min(32),
    MONGODB_URI: z.url(),
});

export type Env = z.infer<typeof envSchema>;