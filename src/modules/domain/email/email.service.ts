import { envConfig } from "@back/env";
import nodemailer from "nodemailer";

export class EmailService {
  protected async sendMail({ to, html }: { to: string; html: string }) {
    const transporter = nodemailer.createTransport({
      host: envConfig.SMTP_HOST,
      port: Number(envConfig.SMTP_PORT),
      secure: true,
      auth: {
        user: envConfig.SMTP_USER,
        pass: envConfig.SMTP_PASS,
      },
    });
    await transporter.sendMail({
      from: envConfig.SMTP_FROM,
      to,
      html,
    });
  }
}
