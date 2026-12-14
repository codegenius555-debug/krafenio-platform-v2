import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/site-content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { IndustryCard } from "@/components/ui/industry-card";

export const metadata = pageMetadata({
  title: "Industries We Serve — KRAFENIO",
  description: "Explore the industry areas KRAFENIO focuses on, from financial services and healthcare to telecommunications and digital platforms.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <main id="main">
      <PageHero eyebrow="INDUSTRIES" title="Solutions for key industries." description="Technology needs context. We consider the workflows, people, and operational challenges that shape each industry." imageSrc="/images/industries-illustration.svg" imageAlt="Abstract illustration of connected industry systems and digital networks" />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="INDUSTRY AREAS" title="Technology shaped around the context." description="These are the industry areas KRAFENIO focuses on. The descriptions express areas of interest, not claims of named clients or completed sector projects." />
          <div className="card-grid card-grid-two industry-detail-grid">
            {industries.map((item) => <IndustryCard key={item.title} item={item} />)}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container technology-approach-grid">
          <div><p className="eyebrow">TECHNOLOGY APPROACH</p><h2>Understand the environment before shaping the solution.</h2></div>
          <p>Engineering capabilities can be applied in different ways depending on the sector, the people using the system, the information involved, and the operational context. We aim to keep those realities in view rather than assume one solution fits every organization.</p>
        </div>
      </section>
      <section className="section section-compact-bottom">
        <div className="container"><div className="inline-cta-panel"><div><p className="eyebrow">YOUR INDUSTRY, YOUR CHALLENGE</p><h2>Let&apos;s talk about what you need to solve.</h2><p>Start a conversation about a product, platform, integration, or engineering challenge.</p></div><Link className="button button-primary" href="/contact">Get in Touch <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div>
      </section>
    </main>
  );
}
