import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { INQUIRY_STATUSES } from "@/lib/inquiry-status";

const schema = z.object({ status: z.enum(INQUIRY_STATUSES) });

function isSameOrigin(request: NextRequest) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const submittedOrigin = new URL(origin).origin;
    const configuredOrigin = process.env.APP_URL ? new URL(process.env.APP_URL).origin : request.nextUrl.origin;
    return submittedOrigin === request.nextUrl.origin || submittedOrigin === configuredOrigin;
  } catch {
    return false;
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "This request could not be accepted." }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Please sign in to continue." }, { status: 401 });
  if (!user.roles.includes("SUPER_ADMIN") && !user.roles.includes("ADMIN")) {
    return NextResponse.json({ message: "You don't have permission to update inquiries." }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Choose a valid inquiry status." }, { status: 400 });
  }

  const { id } = await context.params;
  if (!id || id.length > 100) {
    return NextResponse.json({ message: "The inquiry could not be found." }, { status: 404 });
  }

  try {
    const existing = await db.inquiry.findUnique({ where: { id }, select: { id: true } });
    if (!existing) return NextResponse.json({ message: "The inquiry could not be found." }, { status: 404 });

    const inquiry = await db.inquiry.update({
      where: { id },
      data: { status: parsed.data.status },
      select: { id: true, status: true, updatedAt: true },
    });
    return NextResponse.json({ success: true, inquiry });
  } catch {
    return NextResponse.json({ message: "The inquiry could not be updated. Please try again." }, { status: 503 });
  }
}
