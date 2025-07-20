import z from "zod";

export const authDtoSchema = z.object({
	email: z.string().min(1, 'email req'),
	password: z.string().min(1, 'email req'),
	phoneNumber: z.string().optional(),
})

export type TAuthDto = z.infer<typeof authDtoSchema>