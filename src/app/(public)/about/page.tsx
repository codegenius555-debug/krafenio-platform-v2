import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { companyValues, approachSteps } from "@/data/site-content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ValueCard } from "@/components/ui/value-card";

export const metadata = pageMetadata({
  title: "About KRAFENIO — Engineering Without Borders",
  description: "Learn about KRAFENIO's engineering mindset, values, and collaborative approach to technology solutions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero eyebrow="ABOUT KRAFENIO" title="A global engineering partner for a connected world." description="We bring engineering people, disciplines, and ideas together to solve business problems with practical judgment, collaboration, and care." imageSrc="/images/architecture-illustration.svg" imageAlt="Modern abstract architecture illustration in KRAFENIO's navy and blue visual palette" />
      <section className="section">
        <div className="container story-grid">
          <div>
            <p className="eyebrow">OUR STORY</p>
            <h2>People, ideas, and engineering working together.</h2>
          </div>
          <div className="story-copy">
            <p>KRAFENIO is a software engineering and technology-solutions brand focused on helping organizations design, build, integrate, and improve digital products and technology platforms.</p>
            <p>We believe useful technology begins with understanding the problem. It grows through clear communication, thoughtful decisions, and collaboration between people with different skills and perspectives.</p>
            <p>Our focus is practical engineering: solutions that make sense for the context, can be maintained, and can evolve as needs change.</p>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="OUR VALUES" title="The principles behind the work." description="These values describe the mindset we aim to bring to every collaboration." align="center" />
          <div className="card-grid card-grid-five values-detail-grid">
            {companyValues.map((item) => <ValueCard key={item.title} item={item} />)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="OUR APPROACH" title="Understand. Engineer. Improve." description="A simple way to think about turning a challenge into a useful technology solution." align="center" />
          <div className="approach-grid">
            {approachSteps.map((step) => (
              <article className="approach-step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-about-image">
        <div className="container about-image-grid">
          <div className="about-image-copy">
            <p className="eyebrow">ENGINEERING WITHOUT BORDERS</p>
            <h2>Different perspectives make better problem-solving possible.</h2>
            <p>Our remote-first positioning reflects a belief in collaboration beyond a single office or geography. Clear communication and shared ownership help people work toward a common outcome.</p>
            <Link className="button button-primary" href="/contact">Talk to Our Team <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <Image src="/images/engineering-illustration.svg" alt="Illustration of connected engineering tools and systems" width={760} height={560} loading="lazy" className="about-image" />
        </div>
      </section>
    </main>
  );
}
