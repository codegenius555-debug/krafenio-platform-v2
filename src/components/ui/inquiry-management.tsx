"use client";

import { useState } from "react";
import { INQUIRY_STATUSES, INQUIRY_STATUS_LABELS, type InquiryStatus } from "@/lib/inquiry-status";

type InquiryRecord = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  serviceCategory: string | null;
  timeframe: string | null;
  budgetRange: string | null;
  message: string;
  status: string;
  notificationStatus: string;
  createdAt: string;
};

function InquiryRow({ inquiry }: { inquiry: InquiryRecord }) {
  const initialStatus = INQUIRY_STATUSES.includes(inquiry.status as InquiryStatus)
    ? inquiry.status as InquiryStatus
    : "NEW";
  const [status, setStatus] = useState<InquiryStatus>(initialStatus);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function updateStatus(nextStatus: InquiryStatus) {
    const previousStatus = status;
    setStatus(nextStatus);
    setSaving(true);
    setFeedback("");

    try {
      const response = await fetch(`/api/workspace/inquiries/${encodeURIComponent(inquiry.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const result = await response.json().catch(() => ({})) as { message?: string };
      if (!response.ok) throw new Error(result.message || "The status could not be updated.");
      setFeedback("Saved");
    } catch (error) {
      setStatus(previousStatus);
      setFeedback(error instanceof Error ? error.message : "The status could not be updated.");
    } finally {
      setSaving(false);
    }
  }

  const notificationClass = inquiry.notificationStatus.toLowerCase().replace(/[^a-z]+/g, "-");

  return (
    <tr>
      <td>
        <time dateTime={inquiry.createdAt}>{new Date(inquiry.createdAt).toLocaleString()}</time>
      </td>
      <td>
        <strong>{inquiry.name}</strong>
        <a className="inquiry-email-link" href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
        <span className="inquiry-company">{inquiry.company || "No company provided"}</span>
      </td>
      <td>
        <strong>{inquiry.serviceCategory || "Not specified"}</strong>
        <span className="inquiry-company">{inquiry.timeframe || "Timeframe not specified"}</span>
        <span className="inquiry-company">{inquiry.budgetRange || "Budget not specified"}</span>
      </td>
      <td>
        <details className="inquiry-message-details">
          <summary>Read message</summary>
          <p>{inquiry.message}</p>
        </details>
      </td>
      <td>
        <span className={`inquiry-notification inquiry-notification-${notificationClass}`}>
          {inquiry.notificationStatus.replaceAll("_", " ")}
        </span>
      </td>
      <td>
        <select
          className="inquiry-status-select"
          aria-label={`Status for inquiry from ${inquiry.name}`}
          value={status}
          disabled={saving}
          onChange={(event) => void updateStatus(event.target.value as InquiryStatus)}
        >
          {INQUIRY_STATUSES.map((value) => (
            <option key={value} value={value}>{INQUIRY_STATUS_LABELS[value]}</option>
          ))}
        </select>
        {feedback ? <span className="inquiry-status-feedback" role="status">{feedback}</span> : null}
      </td>
    </tr>
  );
}

export function InquiryManagement({
  inquiries,
  emailNotificationsConfigured,
}: {
  inquiries: InquiryRecord[];
  emailNotificationsConfigured: boolean;
}) {
  return (
    <div className="inquiry-management">
      {!emailNotificationsConfigured ? (
        <div className="inquiry-admin-note" role="status">
          <strong>Email notifications are not configured.</strong>
          <p>New enquiries are still saved here. Add RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL to the server environment to enable internal alerts and sender acknowledgements.</p>
        </div>
      ) : null}

      <section className="panel inquiry-table-panel">
        <div className="inquiry-table-heading">
          <div>
            <h2>Recent enquiries</h2>
            <p className="muted">Showing the latest {inquiries.length} enquiries. Only administrators can access this page.</p>
          </div>
        </div>

        {inquiries.length === 0 ? (
          <p className="inquiry-empty">No enquiries have been received yet.</p>
        ) : (
          <div className="inquiry-table-scroll">
            <table className="table inquiry-table">
              <thead>
                <tr>
                  <th>Received</th>
                  <th>Contact</th>
                  <th>Project context</th>
                  <th>Message</th>
                  <th>Email status</th>
                  <th>Lead status</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => <InquiryRow key={inquiry.id} inquiry={inquiry} />)}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
