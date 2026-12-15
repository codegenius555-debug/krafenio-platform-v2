import { requireRole } from "@/lib/auth";
import { db } from "@/lib/db";
import { InquiryManagement } from "@/components/ui/inquiry-management";

export default async function InquiriesPage() {
  await requireRole(["SUPER_ADMIN", "ADMIN"]);

  const inquiries = await db.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    select: {
      id: true,
      name: true,
      email: true,
      company: true,
      serviceCategory: true,
      timeframe: true,
      budgetRange: true,
      message: true,
      status: true,
      notificationStatus: true,
      createdAt: true,
    },
  });

  const emailNotificationsConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && process.env.CONTACT_TO_EMAIL,
  );

  return (
    <>
      <div className="eyebrow">WORKSPACE / INQUIRIES</div>
      <h1>Website inquiries</h1>
      <p className="muted">Review incoming project enquiries, follow up with prospective clients, and track each lead through its next step.</p>
      <InquiryManagement
        inquiries={inquiries.map((inquiry) => ({ ...inquiry, createdAt: inquiry.createdAt.toISOString() }))}
        emailNotificationsConfigured={emailNotificationsConfigured}
      />
    </>
  );
}
