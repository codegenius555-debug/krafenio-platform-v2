import Link from "next/link";
import { ArrowUpRight, MessagesSquare, Settings2, ShieldCheck, Target } from "lucide-react";
import { serviceDetails, serviceSteps } from "@/data/site-content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceDetailCard } from "@/components/ui/service-detail-card";

const siteUrl = (process.env.APP_URL || "https://krafenio.duckdns.org").replace(/\\/$/, "");

const reasons = [
  {
    title: "Understand before building",
    description: "We clarify the problem, the people it affects, and the outcome that matters before recommending a solution.",
    icon: Target,
  },
  {
    title: "Choose technology with purpose",
    description: "We select tools and architecture according to the requirements, budget, complexity, and operating environment.",
    icon: Settings2,
  },
  {
    title: "Communicate throughout delivery",
    description: "We make progress, trade-offs, decisions, and risks understandable so there are no unnecessary surprises.",
    icon: MessagesSquare,
  },
  {
    title: "Build for long-term use",
    description: "We consider testing, documentation, security, and future maintenance—not just the first release.",
    icon: ShieldCheck,
  },
];

export const metadata = pageMetadata({
  title: "Software Development & Technology Services — KRAFENIO",
  description: "Explore KRAFENIO's custom software development, AI and workflow automation, cloud and DevOps, data engineering, software testing, and systems integration services.",
  path: "/services",
});

const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "KRAFENIO technology services",
  itemListElement: serviceDetails.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: `${siteUrl}/services#${service.id}`,
      provider: {
        "@type": "Organization",
        name: "KRAFENIO",
        url: siteUrl,
      },
    },
  })),
};

export default function ServicesPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        eyebrow="OUR SERVICES"
        title="Practical technology services for real business needs."
        description="We help teams design, build, connect, and improve software. Explore the work each capability can support, the deliverables it may include, and a typical use case."
        compact
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="ENGINEERING CAPABILITIES"
            title="Clear support for complex technology work."
            description="Explore the business challenges we can help with, the work we can take on, and the deliverables a project may include."
          />
          <nav className="service-jump-nav" aria-label="Jump to a service">
            <span className="service-jump-nav-label">Explore services</span>
            {serviceDetails.map((item) => (
              <a className="service-jump-link" href={`#${item.id}`} key={item.id}>
                {item.navLabel}
              </a>
            ))}
          </nav>
          <div className="card-grid card-grid-two service-detail-grid">
            {serviceDetails.map((item, index) => (
              <ServiceDetailCard key={item.id} item={item} index={index} />
            ))}
          </div>
          <div className="service-case-studies-link">
            <p>Want to see how these engineering approaches look in practice?</p>
            <Link className="text-link" href="/case-studies">
              Explore all case studies <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section why-krafenio-section">
        <div className="container">
          <SectionHeading
            eyebrow="WHY KRAFENIO"
            title="A thoughtful engineering partner."
            description="Good technology work starts with clear thinking. We focus on practical decisions, transparent delivery, and solutions that can be maintained."
          />
          <div className="why-krafenio-grid">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <article className="why-krafenio-card" key={reason.title}>
                  <span className="why-krafenio-icon">
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <p className="why-krafenio-number">0{index + 1}</p>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="A PRACTICAL APPROACH"
            title="From understanding to improvement."
            description="A simple framework for keeping the work focused on the problem and the people it serves."
            align="center"
          />
          <div className="approach-grid">
            {serviceSteps.map((step) => (
              <article className="approach-step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-compact-bottom">
        <div className="container">
          <div className="inline-cta-panel">
            <div>
              <p className="eyebrow">LET&apos;S TALK ABOUT YOUR CHALLENGE</p>
              <h2>Have a technology problem to solve?</h2>
              <p>Tell us what you are trying to achieve and start a conversation.</p>
            </div>
            <Link className="button button-primary" href="/contact">
              Start a Project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
