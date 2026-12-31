import z from "zod";

export const updateAccountRequestSchema = z.object({
    fullName: z.string("Full name is required"),
    email: z.email("Invalid email format"),
    country: z.string("Country is required."),
}, {
    error: "Invalid input details"
});

export class UpdateAccountRequestDto implements z.input<typeof updateAccountRequestSchema> {
    fullName!: string;
    email!: string;
    country!: string;
}