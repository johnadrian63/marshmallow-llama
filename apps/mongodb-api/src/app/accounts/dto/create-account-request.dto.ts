import z from "zod";

export const createAccountRequestSchema = z.object({
    fullName: z.string("Full name is required"),
    email: z.email("Invalid email format"),
    address: z.string("Address is required"),
});

export class CreateAccountRequestDto implements z.input<typeof createAccountRequestSchema> {
    fullName!: string;
    email!: string;
    address!: string;
}