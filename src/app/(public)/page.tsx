import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services, industries, homeValues } from "@/data/site-content";
import { pageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { IndustryCard } from "@/components/ui/industry-card";
import { ValueCard } from "@/components/ui/value-card";

export const metadata = pageMetadata({
  title: "KRAFENIO — Software Engineering & Technology Solutions",
  description: "KRAFENIO helps businesses build software, connect systems, and improve everyday workflows through practical software engineering and technology services.",
  path: "/",
});

export default function HomePage() {
  return (
    <main id="main">
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <p className="eyebrow">ENGINEERING WITHOUT BORDERS.</p>
            <h1>Engineering ideas into <span>meaningful digital solutions.</span></h1>
            <p className="hero-description">We design, build, integrate, and improve technology that helps businesses solve problems and move forward.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/contact">Start a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link className="button button-outline-light" href="/services">Explore Services <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
            <p className="hero-footnote">Passion in Every Line of Code.</p>
          </div>
          <div className="home-hero-visual">
            <Image src="/images/engineering-illustration.svg" alt="Illustration of a software workspace with connected code, cloud, and data elements" width={760} height={560} priority className="home-hero-image" />
            <div className="hero-floating-card hero-floating-card-top"><span className="floating-dot" /> Thoughtful engineering</div>
            <div className="hero-floating-card hero-floating-card-bottom"><span className="floating-line" /> Ideas into impact</div>
          </div>
        </div>
        <div className="hero-bottom-glow" aria-hidden="true" />
      </section>

      <section className="section section-services">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE DO" title="Our Core Services" description="Connected engineering capabilities to help turn complex challenges into practical digital solutions." align="center" />
          <div className="card-grid card-grid-three services-grid">
            {services.map((item) => <ServiceCard key={item.title} item={item} linked />)}
          </div>
          <div className="section-link-row"><Link className="text-link" href="/services">Explore all services <ArrowRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="WHY KRAFENIO" title="A thoughtful engineering partner." description="Clear thinking first. Practical technology choices. Transparent delivery. Software built to be maintained." align="center" />
          <div className="card-grid card-grid-four values-grid">
            {homeValues.map((item) => <ValueCard key={item.title} item={item} compact />)}
          </div>
        </div>
      </section>

      <section className="section section-industries">
        <div className="container">
          <SectionHeading eyebrow="INDUSTRIES WE SUPPORT" title="Technology shaped around the way your industry works." description="Every industry has different workflows, systems, and challenges. We apply practical engineering capabilities to the needs of each organization." />
          <div className="card-grid card-grid-three industry-preview-grid">
            {industries.map((item) => <IndustryCard key={item.title} item={item} linked />)}
          </div>
          <div className="section-link-row"><Link className="text-link" href="/industries">Explore industry solutions <ArrowRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section section-about-preview">
        <div className="container about-preview-grid">
          <div className="about-preview-visual">
            <Image src="/images/architecture-illustration.svg" alt="Abstract architectural illustration representing connected ideas and thoughtful design" width={720} height={520} loading="lazy" />
          </div>
          <div className="about-preview-copy">
            <p className="eyebrow">ABOUT KRAFENIO</p>
            <h2>A global engineering mindset, grounded in practical thinking.</h2>
            <p>KRAFENIO brings engineering people, disciplines, and ideas together to solve business problems. We value practical judgment, trust, collaboration, and software that can be understood and maintained.</p>
            <Link className="button button-secondary" href="/about">Get to Know Us <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section contact-cta-section">
        <div className="container">
          <div className="contact-cta-panel">
            <div>
              <p className="eyebrow">LET&apos;S BUILD SOMETHING MEANINGFUL</p>
              <h2>Have an idea? Let&apos;s move it forward.</h2>
              <p>Start with a conversation about the challenge, the opportunity, or the product you have in mind.</p>
            </div>
            <Link className="button button-primary button-light-cta" href="/contact">Get in Touch <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
