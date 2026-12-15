import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { sendInquiryNotifications } from "@/lib/contact-notifications";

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

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "This request could not be accepted." }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Please sign in to continue." }, { status: 401 });
  if (!user.roles.includes("SUPER_ADMIN") && !user.roles.includes("ADMIN")) {
    return NextResponse.json({ message: "You don't have permission to resend inquiry notifications." }, { status: 403 });
  }

  const { id } = await context.params;
  if (!id || id.length > 100) {
    return NextResponse.json({ message: "The inquiry could not be found." }, { status: 404 });
  }

  try {
    const inquiry = await db.inquiry.findUnique({ where: { id } });
    if (!inquiry) return NextResponse.json({ message: "The inquiry could not be found." }, { status: 404 });
    if (inquiry.notificationStatus === "ACCEPTED") {
      return NextResponse.json({ success: true, status: "ACCEPTED", message: "Both notification emails were previously accepted by the email provider." });
    }

    const notificationStatus = await sendInquiryNotifications({
      name: inquiry.name,
      email: inquiry.email,
      company: inquiry.company,
      serviceCategory: inquiry.serviceCategory,
      timeframe: inquiry.timeframe,
      budgetRange: inquiry.budgetRange,
      message: inquiry.message,
    });

    await db.inquiry.update({
      where: { id },
      data: { notificationStatus },
    });

    const message = notificationStatus === "ACCEPTED"
      ? "Both notification emails were accepted by the email provider."
      : notificationStatus === "NOT_CONFIGURED"
        ? "Email notifications are not configured on the server."
        : "Email delivery is still incomplete. Check the Resend configuration and delivery logs.";
    return NextResponse.json({ success: true, status: notificationStatus, message });
  } catch {
    return NextResponse.json({ message: "The notification attempt could not be completed." }, { status: 503 });
  }
}
