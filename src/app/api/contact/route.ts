import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(300).optional().default(""),
});

function isAllowedOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;
  if (!origin) return true;

  try {
    const submittedOrigin = new URL(origin).origin;
    const requestOrigin = request.nextUrl.origin;
    const configuredOrigin = process.env.APP_URL ? new URL(process.env.APP_URL).origin : requestOrigin;
    return submittedOrigin === requestOrigin || submittedOrigin === configuredOrigin;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ message: "This request could not be accepted." }, { status: 403 });
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",").map((value) => value.trim()).filter(Boolean).at(-1);
  const ip = realIp || forwardedFor || "unknown";
  const rate = checkRateLimit(`contact:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { message: "Too many inquiries were submitted from this connection. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 12_000) {
    return NextResponse.json({ message: "The submitted message is too large." }, { status: 413 });
  }

  const rawBody = await request.text();
  if (rawBody.length > 12_000) {
    return NextResponse.json({ message: "The submitted message is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ message: "Please submit a valid form." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Please check your name, email address, and message." }, { status: 400 });
  }

  // A filled honeypot is treated as a successful submission but is not stored.
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ success: true }, { status: 201 });
  }

  try {
    await db.inquiry.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        company: parsed.data.company || null,
        subject: "Website inquiry",
        message: parsed.data.message,
      },
    });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "We couldn't save your inquiry just now. Please try again in a moment." },
      { status: 503 },
    );
  }
}
