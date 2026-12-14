import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Access unavailable — KRAFENIO",
  robots: { index: false, follow: false },
};

export default function UnauthorizedPage() {
  return (
    <main className="access-page">
      <div className="access-card">
        <p className="eyebrow">ACCESS RESTRICTED</p>
        <h1>This area isn&apos;t available for your account.</h1>
        <p>If you believe you should have access, contact your KRAFENIO workspace administrator.</p>
        <Link className="button button-primary" href="/">Return to website</Link>
      </div>
    </main>
  );
}
