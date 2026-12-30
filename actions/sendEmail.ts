"use server";

import { Resend } from "resend";
import ContactFormEmail from "@/email/contact-form-email";

export type SendResult = { status: "idle" | "sent" | "error"; message: string; field?: "email" | "message" };

const FAILED: SendResult = { status: "error", message: "That didn't send. Please message me on LinkedIn instead." };

export async function sendEmail(_previous: SendResult, form: FormData): Promise<SendResult> {
  // People never see this field, so anything in it came from a bot.
  if (form.get("website")) return { status: "sent", message: "Message sent. I'll reply by email." };

  const email = String(form.get("email") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();

  if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { status: "error", field: "email", message: "Enter an email I can reply to, like name@company.com" };
  if (!message) return { status: "error", field: "message", message: "Write a line or two so I know what it is about" };
  if (message.length > 5000) return { status: "error", field: "message", message: "Keep it under 5,000 characters" };

  const { RESEND_API_KEY, CONTACT_EMAIL, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_EMAIL) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_EMAIL");
    return FAILED;
  }

  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `Portfolio message from ${email}`,
      react: ContactFormEmail({ email, message }),
    });
    if (error) throw error;
    return { status: "sent", message: "Message sent. I'll reply by email." };
  } catch (error) {
    console.error("Contact form:", error);
    return FAILED;
  }
}
