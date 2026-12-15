import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceDetails, serviceSteps } from "@/data/site-content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceDetailCard } from "@/components/ui/service-detail-card";

export const metadata = pageMetadata({
  title: "Software Engineering & Technology Services — KRAFENIO",
  description: "Explore KRAFENIO's software engineering, AI and automation, cloud, data, quality engineering, and enterprise integration capabilities.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero eyebrow="OUR SERVICES" title="Practical technology services for real business needs." description="We help teams design, build, connect, and improve software. Explore the work each capability can support, the deliverables it may include, and a typical use case." compact />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="ENGINEERING CAPABILITIES" title="Clear support for complex technology work." description="Each service explains the business challenge, the work we can take on, potential deliverables, and an example of where it can help." />
          <div className="card-grid card-grid-two service-detail-grid">
            {serviceDetails.map((item, index) => <ServiceDetailCard key={item.title} item={item} index={index} />)}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="A PRACTICAL APPROACH" title="From understanding to improvement." description="A simple framework for keeping the work focused on the problem and the people it serves." align="center" />
          <div className="approach-grid">
            {serviceSteps.map((step) => (
              <article className="approach-step" key={step.number}>
                <span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-compact-bottom">
        <div className="container">
          <div className="inline-cta-panel">
            <div><p className="eyebrow">LET&apos;S TALK ABOUT YOUR CHALLENGE</p><h2>Have a technology problem to solve?</h2><p>Tell us what you are trying to achieve and start a conversation.</p></div>
            <Link className="button button-primary" href="/contact">Start a Project <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
