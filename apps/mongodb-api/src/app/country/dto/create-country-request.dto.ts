import z from "zod";

export const createCountryRequestSchema = z.object({
    name: z.string("Name is required"),
    capital: z.string("Capital is required"),
    flag: z.url(),
}, {
    error: "Invalid input details"
});

export class CreateCountryRequestDto implements z.input<typeof createCountryRequestSchema> {
    public name!: string;
    public capital!: string;
    public flag!: string;
}