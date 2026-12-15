export const INQUIRY_STATUSES = [
  "NEW",
  "REVIEWING",
  "AWAITING_INFORMATION",
  "IN_DISCUSSION",
  "QUALIFIED",
  "CLOSED",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  NEW: "New",
  REVIEWING: "Reviewing",
  AWAITING_INFORMATION: "Awaiting information",
  IN_DISCUSSION: "In discussion",
  QUALIFIED: "Qualified",
  CLOSED: "Closed",
};
