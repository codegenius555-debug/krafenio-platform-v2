"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    setBusy(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) throw new Error(result.message || "We couldn't submit your inquiry. Please try again.");
      form.reset();
      setFeedback({ type: "success", message: "Thank you. Your inquiry has been received." });
    } catch (error) {
      setFeedback({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="form-field">
          <span>Full name <span aria-hidden="true">*</span></span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" minLength={2} maxLength={120} required />
        </label>
        <label className="form-field">
          <span>Email address <span aria-hidden="true">*</span></span>
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required />
        </label>
      </div>
      <label className="form-field">
        <span>Company <span className="optional-label">(optional)</span></span>
        <input name="company" type="text" autoComplete="organization" placeholder="Your organization" maxLength={160} />
      </label>
      <label className="form-field">
        <span>How can we help? <span aria-hidden="true">*</span></span>
        <textarea name="message" rows={6} minLength={10} maxLength={5000} placeholder="Tell us a little about your project, goals, or question..." required />
      </label>
      <div className="honeypot-field" aria-hidden="true">
        <label>Leave this field empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="form-privacy">By submitting this form, you acknowledge our <a href="/privacy">Privacy Policy</a>.</p>
      {feedback ? <p className={`form-feedback form-feedback-${feedback.type}`} role={feedback.type === "error" ? "alert" : "status"}>{feedback.message}</p> : null}
      <button className="button button-primary form-submit" type="submit" disabled={busy}>
        {busy ? <><LoaderCircle size={17} className="spinner" aria-hidden="true" /> Sending...</> : <>Send inquiry <ArrowRight size={17} aria-hidden="true" /></>}
      </button>
    </form>
  );
}
