import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industryDetails } from "@/data/site-content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { IndustryDetailCard } from "@/components/ui/industry-detail-card";

export const metadata = pageMetadata({
  title: "Industries We Support — KRAFENIO",
  description: "Explore how KRAFENIO's software engineering, automation, cloud, data, quality, and integration capabilities can support professional services, retail, healthcare, education, logistics, and technology businesses.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="INDUSTRIES WE SUPPORT"
        title="Technology shaped around the way your industry works."
        description="Every industry has different workflows, systems, and operational challenges. We consider those differences when designing and engineering digital solutions—from customer-facing applications and business automation to connected systems and operational tools."
        imageSrc="/images/industries-illustration.svg"
        imageAlt="Abstract illustration of connected industry systems and digital networks"
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="INDUSTRY CHALLENGES & SOLUTIONS"
            title="Understand the context. Design around the work."
            description="Explore common business challenges, ways KRAFENIO may help, potential deliverables, and representative use cases. These examples illustrate possible scenarios; they are not claims of completed client projects."
          />
          <div className="card-grid card-grid-two industry-detail-grid">
            {industryDetails.map((item, index) => (
              <IndustryDetailCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container technology-approach-grid">
          <div>
            <p className="eyebrow">A CONTEXT-LED APPROACH</p>
            <h2>Start with the workflow, not the technology.</h2>
          </div>
          <div className="industry-approach-copy">
            <p>We first look at how work gets done, which systems are involved, who needs the information, and where friction appears. Then we identify which engineering capabilities can help—and which changes are appropriate for the budget, risk, and operating environment.</p>
            <p>The right answer may be a new application, an integration between existing tools, a more dependable data flow, or a focused process improvement. The choice should follow the problem, not a fixed technology stack.</p>
          </div>
        </div>
      </section>

      <section className="section section-compact-bottom">
        <div className="container">
          <div className="inline-cta-panel">
            <div>
              <p className="eyebrow">YOUR INDUSTRY, YOUR CHALLENGE</p>
              <h2>Let&apos;s find a practical way forward.</h2>
              <p>Tell us about your workflows, technology challenges, and business goals. We can start by understanding the problem and exploring what a suitable solution could look like.</p>
            </div>
            <Link className="button button-primary w-50" href="/contact">
              Discuss Your Project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
