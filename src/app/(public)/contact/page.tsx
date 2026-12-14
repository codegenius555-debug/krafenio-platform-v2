import { MessageCircle, Network, Send } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/ui/contact-form";

export const metadata = pageMetadata({
  title: "Contact KRAFENIO — Start a Project",
  description: "Contact KRAFENIO about a software engineering project, technology challenge, or general business inquiry.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main" className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <p className="eyebrow">CONTACT US</p>
          <h1>Let&apos;s talk about your next project.</h1>
          <p>Tell us what you are trying to achieve. Share a project idea, a technical challenge, or a general business question.</p>
        </div>
      </section>
      <section className="section contact-section">
        <div className="container contact-layout">
          <aside className="contact-aside">
            <p className="eyebrow">START A CONVERSATION</p>
            <h2>Good work starts with a clear conversation.</h2>
            <p>Give us a little context and we can understand what you are looking to build, improve, or explore.</p>
            <div className="contact-points">
              <div className="contact-point"><span><MessageCircle size={19} aria-hidden="true" /></span><div><strong>Project inquiries</strong><p>Describe your goals, requirements, or current challenge.</p></div></div>
              <div className="contact-point"><span><Network size={19} aria-hidden="true" /></span><div><strong>Partnership conversations</strong><p>Share an idea for collaboration or technology integration.</p></div></div>
              <div className="contact-point"><span><Send size={19} aria-hidden="true" /></span><div><strong>General questions</strong><p>Use the form for questions about KRAFENIO and its capabilities.</p></div></div>
            </div>
            <div className="contact-operating-note"><span className="operating-dot" /> International · Remote-first</div>
          </aside>
          <div className="contact-form-card">
            <div className="contact-form-heading"><h2>Send an inquiry</h2><p>Fields marked with * are required.</p></div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
