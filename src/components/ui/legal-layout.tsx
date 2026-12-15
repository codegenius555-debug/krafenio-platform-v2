import type { ReactNode } from "react";

type LegalLayoutProps = { eyebrow: string; title: string; children: ReactNode };

export function LegalLayout({ eyebrow, title,  children }: LegalLayoutProps) {
  return (
    <main id="main" className="legal-page">
      <div className="container legal-container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <br />
        <div className="legal-content">{children}</div>
      </div>
    </main>
  );
}
