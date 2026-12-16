import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { caseStudies } from "@/data/case-studies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return {
      title: "Case study not found — KRAFENIO",
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = "/case-studies/" + study.slug;
  const socialImage = "/images/krafenio-social-card.png";

  return {
    title: study.title + " — KRAFENIO",
    description: study.summary,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: study.title + " — KRAFENIO",
      description: study.summary,
      url: canonicalPath,
      siteName: "KRAFENIO",
      type: "article",
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: study.title + " — KRAFENIO",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: study.title + " — KRAFENIO",
      description: study.summary,
      images: [socialImage],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) notFound();

  return (
    <>
      <section className="case-study-detail-hero">
        <div className="container">
          <Link className="case-study-back-link" href="/case-studies">
            <ArrowLeft size={16} aria-hidden="true" /> All case studies
          </Link>
          <p className="eyebrow">{study.category} <span aria-hidden="true">/</span> CASE STUDY {study.number}</p>
          <h1>{study.title}</h1>
          <p className="case-study-detail-summary">{study.summary}</p>
          <div className="case-study-tech-list" aria-label="Technology stack">
            {study.techStack.map((technology) => (
              <span className="case-study-tech-pill" key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </section>

      <main id="main" className="case-study-content">
        <div className="container">
          <section className="case-study-section case-study-overview-grid">
            <div>
              <p className="eyebrow">THE CONTEXT</p>
              <h2>The business challenge</h2>
              <p>{study.context}</p>
            </div>
            <div className="case-study-challenge">
              <p className="eyebrow">THE CHALLENGE</p>
              <h2>Where the complexity lived</h2>
              <p>{study.challenge}</p>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-section-heading">
              <p className="eyebrow">SOLUTION APPROACH</p>
              <h2>Architecture built around the workflow.</h2>
              <p>{study.solution}</p>
            </div>

            <div className="architecture-panel">
              <div className="architecture-panel-heading">
                <div>
                  <p className="eyebrow">HIGH-LEVEL SYSTEM FLOW</p>
                  <h3>Architecture overview</h3>
                </div>
                <span className="architecture-label">Conceptual diagram</span>
              </div>
              <ol className="architecture-flow" aria-label="High-level architecture flow">
                {study.architecture.map((step, index) => (
                  <li key={step.title}>
                    <span className="architecture-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <div className="architecture-node">
                      <p className="architecture-layer">{step.layer}</p>
                      <h4>{step.title}</h4>
                      <p>{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="architecture-caption">
                Conceptual flow based on the anonymized project notes. Deployment topology and service boundaries may vary by implementation.
              </p>
            </div>
          </section>

          <section className="case-study-section case-study-two-column">
            <div>
              <p className="eyebrow">ENGINEERING DECISIONS</p>
              <h2>What made the design dependable.</h2>
              <ul className="case-study-bullet-list">
                {study.engineeringDecisions.map((decision) => (
                  <li key={decision}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="case-study-outcomes">
              <p className="eyebrow">QUALITATIVE OUTCOMES</p>
              <h2>What the approach enabled.</h2>
              <ul className="case-study-bullet-list">
                {study.outcomes.map((outcome) => (
                  <li key={outcome}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
              <p className="case-study-outcome-note">
                Quantitative results are intentionally omitted until they can be supported by approved, verifiable evidence.
              </p>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-section-heading">
              <p className="eyebrow">PROJECT VISUALS</p>
              <h2>Screenshot guidance for a future portfolio-ready version.</h2>
              <p>
                The recommendations below identify the most useful visuals to prepare. They are not screenshots of a live client system; use approved product captures or clearly labeled illustrative mockups.
              </p>
            </div>
            <div className="visual-guidance-grid">
              {study.visuals.map((visual, index) => (
                <article className="visual-guidance-card" key={visual.title}>
                  <div className="visual-guidance-icon">
                    <ImageIcon size={20} aria-hidden="true" />
                    <span>VISUAL {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{visual.title}</h3>
                  <p>{visual.purpose}</p>
                  <div className="visual-guidance-capture">
                    <strong>Capture guidance</strong>
                    <p>{visual.capture}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="case-study-cta">
            <div>
              <p className="eyebrow">START A CONVERSATION</p>
              <h2>Working through a similar engineering challenge?</h2>
              <p>Tell us about the systems, constraints, and outcomes that matter to your team.</p>
            </div>
            <Link className="button button-primary button-light-cta" href="/contact">
              Get in touch <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </section>

          <div className="case-study-bottom-link">
            <Link className="text-link" href="/case-studies">
              <ArrowLeft size={16} aria-hidden="true" /> Back to all case studies
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
