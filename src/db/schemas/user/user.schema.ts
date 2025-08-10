import { sql } from "drizzle-orm";
import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { interestsSchema } from "../interests/interests.schema";
import { EGenderEnum } from "@back/enums/user.enum";

export const userConfigSchema = pgTable("user_config", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  authCode: text("auth_code").notNull(),
  createdAt: timestamp("createdAt").default(sql`CURRENT_TIMESTAMP`),
  updatedAt: timestamp("updatedAt").default(sql`CURRENT_TIMESTAMP`),
});

export const userProfileSchema = pgTable("user_profile", {
  id: uuid().defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => userConfigSchema.id)
    .notNull(),
  birthday: timestamp("birthday"),
  city: text("city"),
  gender: text("gender").$type<EGenderEnum>(),
  profession: text("profession"),
  familyStatus: text("family_status"),
  currency: text("currency"),
  telegram_id: text("telegram_id"),
  createdAt: timestamp("createdAt").default(sql`CURRENT_TIMESTAMP`),
  updatedAt: timestamp("updatedAt").default(sql`CURRENT_TIMESTAMP`),
});

export const userToInterest = pgTable("user_to_interest", {
  userId: uuid("user_id")
    .references(() => userConfigSchema.id)
    .notNull(),
  interestId: uuid("interest_id")
    .references(() => interestsSchema.id)
    .notNull(),
});
