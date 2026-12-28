import type { Enquiry } from "./enquiry";

const OWNER_EMAIL = "sspsurya2002@gmail.com";

// Resend's shared address works without domain setup, but only delivers to the Resend account's own email.
const DEFAULT_SENDER = "BuildWithSSP website <onboarding@resend.dev>";

export function enquiryEmail(enquiry: Enquiry) {
  const details = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    enquiry.company && `Company: ${enquiry.company}`,
    `Service: ${enquiry.serviceTitle}`,
    `Budget: ${enquiry.budget}`,
  ].filter(Boolean);
  return {
    from: process.env.CONTACT_FROM_EMAIL || DEFAULT_SENDER,
    to: [OWNER_EMAIL],
    reply_to: enquiry.email,
    subject: `Website enquiry: ${enquiry.serviceTitle}, from ${enquiry.name}`,
    // Plain text only, so nothing a visitor types can run or load in the inbox.
    text: `${details.join("\n")}\n\n${enquiry.message}\n\n--\nSent from the contact form on buildwithssp.com. Reply to answer ${enquiry.name}.`,
  };
}

/** Throws unless the email service accepted the message, so the visitor is never told it was sent when it was not. */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set.");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(enquiryEmail(enquiry)),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`The email service answered with status ${response.status}.`);
}
