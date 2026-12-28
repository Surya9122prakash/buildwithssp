import { findService } from "./services";

export const ENQUIRY_LIMITS = { name: 100, email: 254, company: 120, message: 4000, messageMin: 20 } as const;

export const BUDGET_OPTIONS = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 to $5,000",
  "$5,000 to $15,000",
  "Over $15,000",
] as const;

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  serviceTitle: string;
  budget: string;
  message: string;
};

export type EnquiryResult =
  | { ok: true; enquiry: Enquiry }
  | { ok: false; error: string }
  | { ok: false; spam: true };

const EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;

// Single-line fields must not smuggle extra lines into the stored brief.
const oneLine = (value: unknown) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim() : "";

const multiLine = (value: unknown) =>
  typeof value === "string"
    ? value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim()
    : "";

export function parseEnquiry(input: unknown): EnquiryResult {
  if (typeof input !== "object" || input === null) return { ok: false, error: "Please fill in the form." };
  const data = input as Record<string, unknown>;

  // Hidden field that people never see. Only automated form fillers complete it.
  if (oneLine(data.website)) return { ok: false, spam: true };

  const name = oneLine(data.name);
  const email = oneLine(data.email).toLowerCase();
  const company = oneLine(data.company);
  const message = multiLine(data.message);

  if (!name || name.length > ENQUIRY_LIMITS.name) return { ok: false, error: "Please enter your name." };
  if (email.length > ENQUIRY_LIMITS.email || !EMAIL.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (company.length > ENQUIRY_LIMITS.company) return { ok: false, error: "The company name is too long." };
  if (message.length < ENQUIRY_LIMITS.messageMin) {
    return { ok: false, error: `Please describe your project in at least ${ENQUIRY_LIMITS.messageMin} characters.` };
  }
  if (message.length > ENQUIRY_LIMITS.message) {
    return { ok: false, error: `Please keep the message under ${ENQUIRY_LIMITS.message} characters.` };
  }

  const budget = BUDGET_OPTIONS.find((option) => option === data.budget) ?? BUDGET_OPTIONS[0];
  return {
    ok: true,
    enquiry: { name, email, company, serviceTitle: findService(data.service)?.title ?? "Not sure yet", budget, message },
  };
}

/** Stored as a Brief without a client account, so it appears in the owner's existing Brief Inbox. */
export function enquiryToBrief(enquiry: Enquiry) {
  const details = [
    `Reply to: ${enquiry.email}`,
    enquiry.company && `Company: ${enquiry.company}`,
    `Service: ${enquiry.serviceTitle}`,
    `Budget: ${enquiry.budget}`,
  ].filter(Boolean);
  return {
    clientName: enquiry.name,
    projectName: `Website enquiry: ${enquiry.serviceTitle}`,
    budget: 0,
    description: `${details.join("\n")}\n\n${enquiry.message}`,
    status: "pending",
    clientId: null,
  };
}
