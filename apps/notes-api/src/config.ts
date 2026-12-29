import { z } from "zod";

export const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().int().default(3000),
    DATABASE_URL: z.url(),
    JWT_SECRET: z.string().min(32),
    OBSERVE_APP_KEY: z.string(),
    OBSERVE_APP_SECRET: z.string(),
    CORS_ORIGINS: z.string()
        .default("")
        .transform((value) => value.split(",").map((origin) => origin.trim()).filter(Boolean)),
});

export type Env = z.infer<typeof envSchema>;