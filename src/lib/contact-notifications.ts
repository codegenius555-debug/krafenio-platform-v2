type InquiryNotificationInput = {
  name: string;
  email: string;
  company: string | null;
  serviceCategory: string | null;
  timeframe: string | null;
  budgetRange: string | null;
  message: string;
};

export type InquiryNotificationStatus = "ACCEPTED" | "PARTIAL" | "FAILED" | "NOT_CONFIGURED";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

async function sendEmail(payload: Record<string, unknown>, apiKey: string) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10_000),
        cache: "no-store",
      });
      if (response.ok) return true;
      if (response.status < 500 || attempt === 1) return false;
    } catch {
      if (attempt === 1) return false;
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  return false;
}

/**
 * Notifications are deliberately optional: inquiries are persisted first, so a
 * missing email configuration or provider outage never discards a lead.
 */
export async function sendInquiryNotifications(input: InquiryNotificationInput): Promise<InquiryNotificationStatus> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) return "NOT_CONFIGURED";

  const details = [
    ["Name", input.name],
    ["Email", input.email],
    ["Company", input.company],
    ["Service", input.serviceCategory],
    ["Timeframe", input.timeframe],
    ["Budget", input.budgetRange],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  const detailsHtml = details
    .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`)
    .join("");
  const safeMessage = escapeHtml(input.message).replace(/\r?\n/g, "<br>");
  const internalText = [
    "A new website inquiry was received.",
    ...details.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    input.message,
  ].join("\n");

  const internalEmail = {
    from,
    to: [to],
    reply_to: input.email,
    subject: "New website inquiry — KRAFENIO",
    text: internalText,
    html: `<h2>New KRAFENIO website inquiry</h2>${detailsHtml}<h3>Message</h3><p>${safeMessage}</p>`,
  };

  const acknowledgementEmail = {
    from,
    to: [input.email],
    subject: "We received your message — KRAFENIO",
    text: `Hi ${input.name},\n\nThank you for contacting KRAFENIO. We've received your message and will review your inquiry.\n\nYour message:\n${input.message}\n\nKRAFENIO`,
    html: `<p>Hi ${escapeHtml(input.name)},</p><p>Thank you for contacting KRAFENIO. We've received your message and will review your inquiry.</p><p><strong>Your message:</strong></p><blockquote>${safeMessage}</blockquote><p>KRAFENIO</p>`,
  };

  const results = await Promise.all([
    sendEmail(internalEmail, apiKey),
    sendEmail(acknowledgementEmail, apiKey),
  ]);
  const delivered = results.filter(Boolean).length;

  if (delivered === 2) return "ACCEPTED";
  if (delivered === 1) return "PARTIAL";
  return "FAILED";
}
