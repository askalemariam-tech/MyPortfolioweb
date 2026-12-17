import nodemailer from "nodemailer";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const { name, email, subject, message } = request.body || {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return response.status(400).json({ error: "Please complete all required fields." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return response.status(400).json({ error: "Please enter a valid email address." });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_PASSWORD?.replace(/\s/g, "");
  const toEmail = process.env.CONTACT_TO_EMAIL || smtpUser;

  if (!smtpUser || !smtpPassword) {
    console.error("SMTP_USER or SMTP_PASSWORD is not configured.");
    return response.status(500).json({ error: "Email service is not configured." });
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure,
    auth: {
      user: smtpUser,
      pass: smtpPassword
    }
  });

  try {
    await transporter.sendMail({
      from: `"${name.trim().replace(/["\r\n]/g, "")}" <${smtpUser}>`,
      to: toEmail,
      replyTo: email.trim(),
      subject: subject.trim().slice(0, 200) || "Portfolio message",
      text: `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
    });

    return response.status(200).json({ ok: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return response.status(500).json({ error: "Unable to send message." });
  }
}
