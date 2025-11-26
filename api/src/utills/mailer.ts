import nodemailer from 'nodemailer'

export interface sendEmailOptions{
    to:string
    subject: string
    html: string
}

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Boolean(process.env.SMTP_SECURE === 'true'),
    auth: process.env.SMTP_USER && process.env.SMTP_PASS ? {
        user: process.env.SMTP_USER,
        pass:process.env.SMTP_PASS,
    } : undefined   
})

export async function sendEmail(opts: sendEmailOptions) {
    const from = process.env.Email_FROM || "no-reply@example.com"
    await transporter.sendMail({from,...opts})
}

export function otpEmailTemplates(code: string) {
    return `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:24px;border:1px solid #eee;border-radius:12px">
    <h2 style="margin:0 0 12px">Verify your email</h2>
    <p>Use the following One-Time Password (OTP) to verify your email. It expires in 10 minutes.</p>
    <div style="font-size:28px;letter-spacing:6px;font-weight:700;background:#f7f7f7;padding:12px 16px;text-align:center;border-radius:8px;margin:16px 0">
      ${code}
    </div>
    <p>If you didn't request this, you can safely ignore this email.</p>
  </div>
    `
}