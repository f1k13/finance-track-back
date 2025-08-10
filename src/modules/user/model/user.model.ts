import { EGenderEnum } from "@back/enums/user.enum";
import { z } from "zod";

export const userDtoSchema = z.object({
  email: z.string().min(1),
  authCode: z.string().min(1),
});

export const initAuthSchema = z.object({
  email: z.string().min(1)
})
export type TInitAuthDto = z.infer<typeof initAuthSchema>
export type TUserDto = z.infer<typeof userDtoSchema>;

export const userProfileSchema = z.object({
  userId: z.string().min(1),
  birthday: z.date().optional(),
  nickname: z.string().optional(),
  bio: z.string().optional(),
  interests: z.array(z.string().min(1)).optional(),
  city: z.string().optional(),
  gender: z.enum([EGenderEnum.FEMALE, EGenderEnum.MALE]).optional(),
  profession: z.string().optional(),
  familyStatus: z.string().optional(),
  currency: z.string().optional(),
  telegram_id: z.string().optional()
});

export type TUserProfileDto = z.infer<typeof userProfileSchema>;

export const getUserByIdSchema = z.object({
  userId: z.string().min(1),
});

export type TGetUserById = z.infer<typeof getUserByIdSchema>;
