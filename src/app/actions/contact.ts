"use server";

import { Resend } from "resend";
import { site } from "@/lib/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, key: string, max: number) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (field(formData, "company_website", 200)) {
    return { status: "success", message: "Thanks! We'll get back to you soon." };
  }

  const name = field(formData, "name", 200);
  const email = field(formData, "email", 200);
  const phone = field(formData, "phone", 50);
  const product = field(formData, "product", 200);
  const message = field(formData, "message", 5000);

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in your name, email and message." };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return {
      status: "error",
      message: `Sorry, we couldn't send your message. Please email us at ${site.email}.`,
    };
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "—"],
    ["Product", product || "—"],
  ];

  const html = `
    <h2>New inquiry from ${escapeHtml(site.name)} website</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="font-weight:600;vertical-align:top">${k}</td><td>${escapeHtml(v)}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="font-weight:600;margin-top:16px">Message</p>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? `${site.name} <onboarding@resend.dev>`,
    to: (process.env.CONTACT_TO_EMAIL ?? site.email).split(",").map((s) => s.trim()),
    replyTo: email,
    subject: `New inquiry from ${name}${product ? ` — ${product}` : ""}`,
    html,
    text,
  });

  if (error) {
    console.error("Resend error:", error);
    return {
      status: "error",
      message: `Sorry, we couldn't send your message. Please email us at ${site.email}.`,
    };
  }

  return { status: "success", message: "Thanks! Your message has been sent. We'll reply within one business day." };
}
