import { config } from "dotenv";
import { z } from "zod";

config();

const envSchema = z.object({
  PORT: z.string().nonempty("PORT is req"),
  DATABASE_URL: z.string().nonempty("DATEBASE_URL is req"),
  BOT_TOKEN: z.string().nonempty("BOT_TOKEN is req"),
  SECRET_KEY: z.string().nonempty("SECRET_KEY is req"),
  SMTP_HOST: z.string().nonempty("SMTP_HOST is required"),
  SMTP_PORT: z.string().nonempty("SMTP_PORT is required"),
  SMTP_USER: z.string().nonempty("SMTP_USER is required"),
  SMTP_PASS: z.string().nonempty("SMTP_PASS is required"),
  SMTP_FROM: z.string().nonempty("SMTP_FROM is required"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment variables:", parsedEnv.error.format());
  process.exit(1);
}

export const envConfig = parsedEnv.data;
