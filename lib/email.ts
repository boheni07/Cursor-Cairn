import "server-only";
import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const client = apiKey ? new Resend(apiKey) : null;

export type SendEmailInput = {
  from: string;
  to: string;
  subject: string;
  text: string;
};

export type SendEmailResult = { ok: true } | { ok: false; reason: "no_key" | "send_failed" };

export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  if (!client) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[email:dev]", input.subject, "->", input.to);
    }
    return { ok: false, reason: "no_key" };
  }
  try {
    await client.emails.send(input);
    return { ok: true };
  } catch {
    return { ok: false, reason: "send_failed" };
  }
}
