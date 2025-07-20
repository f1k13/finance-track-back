import { z } from "zod";

export const userDtoSchema = z.object({
  email: z.string().min(1),
  password: z.string().min(1),
  phoneNumber: z.string().optional(),
});

export type TUserDto = z.infer<typeof userDtoSchema>;

export const userProfileSchema = z.object({
  userId: z.string().min(1),
  birthday: z.date().optional(),
  nickname: z.string().optional(),
  bio: z.string().optional(),
  interests: z.array(z.string().min(1)).optional(),
});

export type TUserProfileDto = z.infer<typeof userProfileSchema>;

export const getUserByIdSchema = z.object({
  userId: z.string().min(1),
});

export type TGetUserById = z.infer<typeof getUserByIdSchema>;
