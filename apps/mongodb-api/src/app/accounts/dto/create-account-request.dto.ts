import z from "zod";

export const createAccountRequestSchema = z.object({
    fullName: z.string("Full name is required"),
    email: z.email("Invalid email format"),
    password: z.string("Password is required"),
}, {
    error: "Invalid input details"
});

export class CreateAccountRequestDto implements z.input<typeof createAccountRequestSchema> {
    fullName!: string;
    email!: string;
    password!: string;
}