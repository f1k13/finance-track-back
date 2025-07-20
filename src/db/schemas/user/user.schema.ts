import { sql } from "drizzle-orm";
import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { interestsSchema } from "../interests/interests.schema";

export const userConfigSchema = pgTable("user_config", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  phoneNumber: text("phone_number").unique(),
  password: text("password").notNull(),
  createdAt: timestamp("createdAt").default(sql`CURRENT_TIMESTAMP`),
  updatedAt: timestamp("updatedAt").default(sql`CURRENT_TIMESTAMP`),
});

export const userProfileSchema = pgTable("user_profile", {
  id: uuid().defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => userConfigSchema.id)
    .notNull(),
  birthday: timestamp("birthday"),
  nickname: text("nickname"),
  bio: text("bio"),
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
