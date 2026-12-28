import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { enquiryToBrief, parseEnquiry } from "@/lib/enquiry";
import { takeRateLimit, visitorAddress } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const MAX_BODY_CHARS = 20_000;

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
    // Automated submissions get a normal answer, and nothing is stored.
    if ("spam" in result) return NextResponse.json({ ok: true }, { status: 201 });
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  try {
    const withinVisitorLimit = await takeRateLimit("contact", visitorAddress(request.headers), 5, 3600);
    const withinSiteLimit = withinVisitorLimit && (await takeRateLimit("contact-site", "all", 100, 86_400));
    if (!withinSiteLimit) {
      return NextResponse.json(
        { error: "Too many messages were sent from here. Please try again later or email directly." },
        { status: 429 },
      );
    }
    await prisma.brief.create({ data: enquiryToBrief(result.enquiry) });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Contact form error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      { error: "Your message was not sent because of a problem on our side. Please email directly." },
      { status: 503 },
    );
  }
}
