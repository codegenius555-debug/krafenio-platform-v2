import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalLayout } from "@/components/ui/legal-layout";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Privacy Policy — KRAFENIO",
    description: "Read how information submitted through the KRAFENIO website is handled.",
    path: "/privacy",
  }),
};

export default function PrivacyPage() {
  return (
    <LegalLayout eyebrow="LEGAL INFORMATION" title="Privacy Policy" intro="This draft explains the information submitted through the KRAFENIO website and how inquiry information is used. Last updated: 15 December 2026.">
      <section><h2>1. Who this policy covers</h2><p>This policy applies to the public KRAFENIO website and information submitted through its contact form. KRAFENIO is the brand name used on this website. The legal entity name, registration details, and operating jurisdiction must be added after they are confirmed.</p></section>
      <section><h2>2. Information collected</h2><p>When you submit the contact form, the website requests your name, email address, and message. You may optionally provide your company name, the service you are interested in, your project timeframe, and a budget range. The form also uses a short-lived submission key to prevent accidental duplicate processing. Please do not include passwords, payment information, government identification numbers, health records, or other sensitive personal information in the message.</p></section>
      <section><h2>3. How inquiry information is used</h2><p>Information submitted through the contact form is used to receive, review, categorize, and respond to the inquiry and to understand the request being made. Contact submissions are stored in the website application database and may be reviewed by authorized KRAFENIO administrators. If email notifications are enabled, the configured email delivery provider (Resend) processes the relevant contact details to notify the company mailbox and send an acknowledgement to the sender.</p></section>
      <section><h2>4. Sharing and service providers</h2><p>Website hosting, application operation, database storage, and optional email delivery may involve service providers acting to support the website. Resend is the email delivery integration in the application when configured. The final policy must identify the actual hosting, database, and email providers in use and explain any other disclosures that occur. Do not publish this draft until those providers and practices have been confirmed.</p></section>
      <section><h2>5. Data retention</h2><p>A fixed retention period was not established in the supplied project materials. KRAFENIO should approve a retention schedule for inquiry records and update this section before production publication.</p></section>
      <section><h2>6. Cookies, analytics, and technical information</h2><p>The complete cookie and analytics behavior of the production domain has not been confirmed in the supplied materials. The public website, login, and workspace areas should be reviewed together so this section accurately describes any cookies, authentication sessions, analytics, or other tracking that is used.</p></section>
      <section><h2>7. Security</h2><p>Reasonable technical and organizational measures should be used to protect inquiry information. No internet transmission or storage method can be described as completely secure. KRAFENIO should publish only safeguards that are actually implemented and maintained.</p></section>
      <section><h2>8. Your choices and privacy questions</h2><p>If you have a question about an inquiry you submitted or wish to request access, correction, or deletion where applicable, contact KRAFENIO through the <a href="/contact">contact form</a>. The final policy should be updated to describe the rights and response process that apply in the jurisdictions where the company operates.</p></section>
      <section><h2>9. Changes to this policy</h2><p>This policy may be updated as the website and business practices change. The effective date should be updated whenever a revised policy is published.</p></section>
    </LegalLayout>
  );
}
