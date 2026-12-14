import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalLayout } from "@/components/ui/legal-layout";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Terms of Use — KRAFENIO",
    description: "Review the terms for accessing and using the KRAFENIO website.",
    path: "/terms",
  }),
};

export default function TermsPage() {
  return (
    <LegalLayout eyebrow="LEGAL INFORMATION" title="Terms of Use" intro="These draft terms describe basic expectations for using the KRAFENIO website. Last updated: 14 December 2026.">
      <section><h2>1. About these terms</h2><p>These terms apply to your access to and use of the KRAFENIO website. KRAFENIO is the brand name used on this website. The legal entity that operates the website and its registered address must be confirmed and added before these terms are finalized.</p></section>
      <section><h2>2. Website information</h2><p>The website provides general information about KRAFENIO&apos;s stated software engineering and technology-solutions capabilities. Website content is provided for general informational purposes and is not, by itself, an offer, statement of work, or commitment to provide a particular service.</p></section>
      <section><h2>3. Acceptable use</h2><p>You may use the website for lawful purposes. You must not attempt to disrupt the website, gain unauthorized access to systems or data, submit malicious content, or use the website in a way that violates applicable law or the rights of others.</p></section>
      <section><h2>4. Intellectual property</h2><p>Names, logos, text, graphics, and other materials displayed on the website may be owned by KRAFENIO or used under permission or license. You may not reproduce or commercially exploit website materials without the permission of the relevant rights holder, except where applicable law allows.</p></section>
      <section><h2>5. Information you submit</h2><p>If you submit information through the contact form, you are responsible for ensuring that it is accurate and that you are permitted to share it. Do not submit confidential information unless an appropriate arrangement has been made.</p></section>
      <section><h2>6. Third-party websites</h2><p>The website may link to external websites or services. KRAFENIO does not control those external resources and is not responsible for their content, availability, or privacy practices.</p></section>
      <section><h2>7. Availability and disclaimers</h2><p>KRAFENIO aims to keep website information useful and available, but does not guarantee uninterrupted access or that every item of information is complete or current. Any specific service, scope, delivery commitment, or commercial arrangement must be agreed separately in writing.</p></section>
      <section><h2>8. Liability and governing law</h2><p>Any final limitation of liability, consumer rights language, dispute process, and governing-law provision must be reviewed and tailored to the confirmed legal entity and jurisdictions in which the website operator does business. This draft does not select a governing law or replace that review.</p></section>
      <section><h2>9. Changes and contact</h2><p>These terms may be updated when the website or business requirements change. Questions about these terms may be sent through the <a href="/contact">KRAFENIO contact form</a>.</p></section>
    </LegalLayout>
  );
}
