import type { ReactNode } from "react";

type LegalLayoutProps = { eyebrow: string; title: string; intro: string; children: ReactNode };

export function LegalLayout({ eyebrow, title, intro, children }: LegalLayoutProps) {
  return (
    <main id="main" className="legal-page">
      <div className="container legal-container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        <p className="legal-review-note">Review notice: this draft must be checked against KRAFENIO’s actual legal entity, operating jurisdictions, service providers, and business practices before production publication.</p>
        <div className="legal-content">{children}</div>
      </div>
    </main>
  );
}
