import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { SERVICE_CATEGORIES, PROJECT_TIMEFRAMES, PROJECT_BUDGET_RANGES } from "@/lib/contact-options";
import { sendInquiryNotifications } from "@/lib/contact-notifications";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  company: z.string().trim().max(160).optional().default(""),
  serviceCategory: z.union([z.enum(SERVICE_CATEGORIES), z.literal("")]).optional().default(""),
  timeframe: z.union([z.enum(PROJECT_TIMEFRAMES), z.literal("")]).optional().default(""),
  budgetRange: z.union([z.enum(PROJECT_BUDGET_RANGES), z.literal("")]).optional().default(""),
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

function acceptedResponse() {
  return NextResponse.json(
    { success: true, message: "Thanks for reaching out. Your inquiry has been received." },
    { status: 201 },
  );
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ message: "This request could not be accepted." }, { status: 403 });
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  const forwardedFor = request.headers.get("x-forwarded-for")
    ?.split(",")
    .map((value) => value.trim())
    .filter(Boolean)
    .at(-1);
  const ip = realIp || forwardedFor || "unknown";
  const rate = checkRateLimit(`contact:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { message: "Too many inquiries were submitted from this connection. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(contentLength) && contentLength > 12_000) {
    return NextResponse.json({ message: "The submitted message is too large." }, { status: 413 });
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > 12_000) {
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
    return NextResponse.json(
      { message: "Please check your name, email address, service selection, and message." },
      { status: 400 },
    );
  }

  // A filled honeypot is treated as successful but is never stored or emailed.
  if (parsed.data.website.trim().length > 0) return acceptedResponse();

  const idempotencyKey = z.string().uuid().safeParse(request.headers.get("idempotency-key"));
  if (!idempotencyKey.success) {
    return NextResponse.json({ message: "Please refresh the form and try again." }, { status: 400 });
  }

  try {
    const existing = await db.inquiry.findUnique({ where: { submissionKey: idempotencyKey.data } });
    if (existing) return acceptedResponse();

    const inquiry = await db.inquiry.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        company: parsed.data.company || null,
        subject: "Website inquiry",
        message: parsed.data.message,
        serviceCategory: parsed.data.serviceCategory || null,
        timeframe: parsed.data.timeframe || null,
        budgetRange: parsed.data.budgetRange || null,
        submissionKey: idempotencyKey.data,
        notificationStatus: "PENDING",
      },
    });

    // Save first. Email provider outages must not cause a lead to be lost.
    const notificationStatus = await sendInquiryNotifications({
      name: inquiry.name,
      email: inquiry.email,
      company: inquiry.company,
      serviceCategory: inquiry.serviceCategory,
      timeframe: inquiry.timeframe,
      budgetRange: inquiry.budgetRange,
      message: inquiry.message,
    });

    try {
      await db.inquiry.update({
        where: { id: inquiry.id },
        data: { notificationStatus },
      });
    } catch {
      // The persisted inquiry remains available for review; PENDING flags an incomplete notification update.
    }

    return acceptedResponse();
  } catch {
    // Handles a simultaneous retry that raced the unique idempotency constraint.
    try {
      const duplicate = await db.inquiry.findUnique({ where: { submissionKey: idempotencyKey.data } });
      if (duplicate) return acceptedResponse();
    } catch {
      // Fall through to the generic persistence error.
    }

    return NextResponse.json(
      { message: "We couldn't save your inquiry just now. Your message is still in this form; please try again shortly." },
      { status: 503 },
    );
  }
}
