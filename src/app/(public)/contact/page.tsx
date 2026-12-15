import { MessageCircle, Network, Send } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/ui/contact-form";

export const metadata = pageMetadata({
  title: "Contact KRAFENIO — Tell Us What You're Working On",
  description: "Tell KRAFENIO about your project, business challenge, or technology goals. You don't need a complete specification to start a conversation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main" className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <p className="eyebrow">START A CONVERSATION</p>
          <h1>Tell us what you&apos;re working on.</h1>
          <p>
            Share the challenge, the outcome you&apos;re aiming for, and any important timing or technical context.
            You don&apos;t need a complete specification to start the conversation. We&apos;ll review your message
            and respond using the contact details you provide.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-layout">
          <aside className="contact-aside">
            <p className="eyebrow">WHAT TO EXPECT</p>
            <h2>Good work starts with a clear conversation.</h2>
            <p>
              A little context helps us understand what you want to build, improve, or explore.
              Share what you know so far; it&apos;s fine if some details are still undecided.
            </p>

            <div className="contact-points">
              <div className="contact-point">
                <span><MessageCircle size={19} aria-hidden="true" /></span>
                <div>
                  <strong>Describe the challenge</strong>
                  <p>Tell us what is difficult today and what a better outcome would look like.</p>
                </div>
              </div>
              <div className="contact-point">
                <span><Network size={19} aria-hidden="true" /></span>
                <div>
                  <strong>Add useful context</strong>
                  <p>Share the systems involved, timing, or constraints if you already know them.</p>
                </div>
              </div>
              <div className="contact-point">
                <span><Send size={19} aria-hidden="true" /></span>
                <div>
                  <strong>Start without a full specification</strong>
                  <p>You can begin with an idea or question. We&apos;ll use the conversation to understand the next step.</p>
                </div>
              </div>
            </div>

            <div className="contact-operating-note"><span className="operating-dot" /> International · Remote-first</div>
          </aside>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <h2>Tell us about your project</h2>
              <p>Required fields are marked with *. The other details are optional.</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
