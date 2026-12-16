"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { PROJECT_BUDGET_RANGES, PROJECT_TIMEFRAMES, SERVICE_CATEGORIES } from "@/lib/contact-options";

export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const submissionKey = useRef<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const key = submissionKey.current ?? crypto.randomUUID();
    submissionKey.current = key;

    setBusy(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": key,
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) throw new Error(result.message || "We couldn't submit your inquiry. Please try again.");

      form.reset();
      submissionKey.current = null;
      setFeedback({
        type: "success",
        message: result.message || "Thanks for reaching out. Your inquiry has been received.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: error instanceof Error
          ? error.message
          : "Something went wrong. Your message is still here; please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} onChange={() => { submissionKey.current = null; }} aria-busy={busy}>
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

      <div className="form-row">
        <label className="form-field">
          <span>What do you need help with? <span className="optional-label">(optional)</span></span>
          <select name="serviceCategory" defaultValue="">
            <option value="">Select a service</option>
            {SERVICE_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </label>
        <label className="form-field">
          <span>Project timeframe <span className="optional-label">(optional)</span></span>
          <select name="timeframe" defaultValue="">
            <option value="">Select a timeframe</option>
            {PROJECT_TIMEFRAMES.map((timeframe) => <option key={timeframe} value={timeframe}>{timeframe}</option>)}
          </select>
        </label>
      </div>

      <label className="form-field">
        <span>Budget range <span className="optional-label">(optional)</span></span>
        <select name="budgetRange" defaultValue="">
          <option value="">Prefer not to say</option>
          {PROJECT_BUDGET_RANGES.map((range) => <option key={range} value={range}>{range}</option>)}
        </select>
      </label>

      <label className="form-field">
        <span>What are you working on? <span aria-hidden="true">*</span></span>
        <textarea
          name="message"
          rows={6}
          minLength={10}
          maxLength={5000}
          placeholder="Share the challenge, the outcome you're aiming for, and any important timing or technical context..."
          required
        />
      </label>

      <div className="honeypot-field" aria-hidden="true">
        <label>Leave this field empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <p className="form-privacy" id="contact-privacy">
        By submitting this form, you acknowledge our <a href="/privacy">Privacy Policy</a>. Please don&apos;t include passwords, payment details, or other sensitive information.
      </p>

      {feedback ? (
        <p
          className={`form-feedback form-feedback-${feedback.type}`}
          role={feedback.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {feedback.message}
        </p>
      ) : null}

      <button className="button button-primary form-submit" type="submit" disabled={busy} aria-describedby="contact-privacy">
        {busy
          ? <><LoaderCircle size={17} className="spinner" aria-hidden="true" /> Sending...</>
          : <>Send inquiry <ArrowRight size={17} aria-hidden="true" /></>}
      </button>
    </form>
  );
}
