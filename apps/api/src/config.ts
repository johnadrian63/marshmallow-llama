import { z } from "zod";

export const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().default(3000),
    JWT_SECRET: z.string().min(32),
    MONGODB_URI: z.url(),
    OLLAMA_API_URL: z.url(),
    CORS_ORIGIN: z.string().default("").transform((value: string) => {
        return value.split(",").map((origin: string) => {
            return origin.trim();
        }).filter(Boolean);
    }),
});

export type Env = z.infer<typeof envSchema>;