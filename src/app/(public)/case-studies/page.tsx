import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { caseStudies, caseStudyDisclosure } from "@/data/case-studies";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Engineering Case Studies — KRAFENIO",
  description:
    "Explore anonymized engineering experience across commerce, financial services, cloud automation, logistics, and applied AI.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="ENGINEERING EXPERIENCE"
        title="Thoughtful engineering for complex, real-world workflows."
        description="Explore anonymized examples of the architecture decisions, integration patterns, and engineering practices behind dependable digital systems."
        compact
      />

      <section className="section case-studies-section">
        <div className="container">
          <div className="case-study-disclosure" role="note">
            <strong>About these examples</strong>
            <p>{caseStudyDisclosure}</p>
          </div>

          <SectionHeading
            eyebrow="SELECTED EXPERIENCE"
            title="Five challenges. Five engineering perspectives."
            description="Each case study explains the business context, the engineering challenge, the architecture, and the decisions that shaped the solution."
          />

          <div className="case-study-grid">
            {caseStudies.map((study) => (
              <article className="case-study-card" key={study.slug}>
                <div className="case-study-card-topline">
                  <span className="case-study-number">{study.number}</span>
                  <span className="case-study-category">{study.category}</span>
                </div>
                <h2>{study.cardTitle}</h2>
                <p>{study.summary}</p>
                <div className="case-study-card-stack" aria-label="Technology highlights">
                  {study.techStack.slice(0, 4).map((technology) => (
                    <span className="case-study-tag" key={technology}>{technology}</span>
                  ))}
                  {study.techStack.length > 4 ? (
                    <span className="case-study-tag case-study-tag-muted">+{study.techStack.length - 4}</span>
                  ) : null}
                </div>
                <Link className="case-study-card-link" href={"/case-studies/" + study.slug}>
                  Explore case study <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-compact-bottom">
        <div className="container">
          <div className="inline-cta-panel">
            <div>
              <p className="eyebrow">HAVE A SIMILAR CHALLENGE?</p>
              <h2>Let’s talk about what you’re building.</h2>
              <p>Start with the problem, the people it affects, and the outcome you need to achieve.</p>
            </div>
            <Link className="button button-primary" href="/contact">
              Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
