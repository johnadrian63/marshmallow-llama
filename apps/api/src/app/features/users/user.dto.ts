import z from "zod";

export const userResponseSchema = z.object({
    id: z.string(),
    email: z.email(),
    createdAt: z.string(),
});

export type UserResponseDto = z.infer<typeof userResponseSchema>;