import nodemailer from "nodemailer";
import type { Enquiry } from "./enquiry";

const OWNER_EMAIL = "sspsurya2002@gmail.com";

export function enquiryEmail(enquiry: Enquiry) {
  const details = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    enquiry.company && `Company: ${enquiry.company}`,
    `Service: ${enquiry.serviceTitle}`,
    `Budget: ${enquiry.budget}`,
  ].filter(Boolean);
  return {
    from: { name: "BuildWithSSP website", address: OWNER_EMAIL },
    to: OWNER_EMAIL,
    replyTo: { name: enquiry.name, address: enquiry.email },
    subject: `Website enquiry: ${enquiry.serviceTitle}, from ${enquiry.name}`,
    // Plain text only, so nothing a visitor types can run or load in the inbox.
    text: `${details.join("\n")}\n\n${enquiry.message}\n\n--\nSent from the contact form on buildwithssp.com. Reply to answer ${enquiry.name}.`,
  };
}

/** Throws unless Gmail accepted the message, so the visitor is never told it was sent when it was not. */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  // Google shows the app password in groups of four. The spaces are not part of it.
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!appPassword) throw new Error("GMAIL_APP_PASSWORD is not set.");

  const gmail = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: OWNER_EMAIL, pass: appPassword },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    await gmail.sendMail(enquiryEmail(enquiry));
  } catch (error) {
    // Gmail's full answer can repeat account details, so only the short code goes to the log.
    const code = error instanceof Error && "code" in error ? String(error.code) : "unknown";
    throw new Error(`Gmail did not accept the message (${code}).`);
  } finally {
    gmail.close();
  }
}
