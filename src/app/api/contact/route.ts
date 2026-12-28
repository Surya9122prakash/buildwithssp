import { NextRequest, NextResponse } from "next/server";
import { parseEnquiry } from "@/lib/enquiry";
import { takeRateLimit, visitorAddress } from "@/lib/rate-limit";
import { sendEnquiry } from "@/lib/send-enquiry";

export const dynamic = "force-dynamic";

const MAX_BODY_CHARS = 20_000;

/** The daily limit keeps a flood of messages from using up Gmail's own sending allowance. */
async function isWithinLimits(headers: Headers): Promise<boolean> {
  try {
    if (!(await takeRateLimit("contact", visitorAddress(headers), 5, 3600))) return false;
    return await takeRateLimit("contact-site", "all", 90, 86_400);
  } catch (error) {
    // An enquiry matters more than the limit, and Gmail has its own.
    console.error("Contact form limit unavailable:", error instanceof Error ? error.message : "unknown");
    return true;
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) return NextResponse.json({ error: "The message is too long." }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Please fill in the form." }, { status: 400 });
  }

  const result = parseEnquiry(body);
  if (!result.ok) {
    // Automated submissions get a normal answer, and nothing is sent.
    if ("spam" in result) return NextResponse.json({ ok: true }, { status: 201 });
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  if (!(await isWithinLimits(request.headers))) {
    return NextResponse.json(
      { error: "Too many messages were sent from here. Please try again later or email directly." },
      { status: 429 },
    );
  }

  try {
    await sendEnquiry(result.enquiry);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Contact form error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      { error: "Your message was not sent because of a problem on our side. Please email directly." },
      { status: 503 },
    );
  }
}
