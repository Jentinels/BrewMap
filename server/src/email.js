import nodemailer from "nodemailer";
import { config } from "./config.js";

export const isEmailConfigured = () =>
  Boolean(config.smtp.host && config.smtp.user && config.smtp.pass && config.smtp.from);

export async function sendPasswordResetEmail(email, token) {
  const transport = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure || config.smtp.port === 465,
    auth: { user: config.smtp.user, pass: config.smtp.pass },
  });
  const resetUrl = `${config.appScheme}://reset-password?token=${encodeURIComponent(token)}`;

  await transport.sendMail({
    from: config.smtp.from,
    to: email,
    subject: "Reset your BrewMap password",
    text: `Use this link within one hour to reset your BrewMap password: ${resetUrl}\n\nIf you did not request this, you can ignore this email.`,
    html: `<p>Use this link within one hour to reset your BrewMap password:</p><p><a href="${resetUrl}">Reset password</a></p><p>If you did not request this, you can ignore this email.</p>`,
  });
}
