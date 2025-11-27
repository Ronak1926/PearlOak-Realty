import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); // ensure .env loads

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

function getSMTPConfig() {
  return {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_PORT === "465",
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM || "no-reply@example.com"
  };
}

export async function sendEmail(opts: SendEmailOptions) {
  const cfg = getSMTPConfig();

  if (!cfg.host) {
    throw new Error("SMTP is not configured on the server (missing SMTP_HOST).");
  }

  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
    tls: { rejectUnauthorized: false },
  });

  await transporter.sendMail({
    from: cfg.from,
    ...opts,
  });
}

export function otpEmailTemplate(code: string) {
  return `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:24px;border:1px solid #eee;border-radius:12px">
      <h2 style="margin:0 0 12px">Verify your email</h2>
      <p>Use the following One-Time Password (OTP) to verify your email. It expires in 10 minutes.</p>
      <div style="font-size:28px;letter-spacing:6px;font-weight:700;background:#f7f7f7;padding:12px 16px;text-align:center;border-radius:8px;margin:16px 0">
        ${code}
      </div>
      <p>If you didn't request this, you can safely ignore this email.</p>
    </div>
  `;
}
