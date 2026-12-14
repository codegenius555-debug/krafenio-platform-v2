import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { careerValues } from "@/data/site-content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ValueCard } from "@/components/ui/value-card";

export const metadata = pageMetadata({
  title: "Careers at KRAFENIO",
  description: "Discover KRAFENIO's remote-first, collaborative engineering culture and get in touch about future opportunities.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <main id="main">
      <PageHero eyebrow="CAREERS AT KRAFENIO" title="Build, learn, and grow with a global team." description="Bring your perspective, curiosity, and craft to a collaborative engineering culture focused on meaningful work." imageSrc="/images/workspace-illustration.svg" imageAlt="Illustration of a calm collaborative workspace with a laptop and desk" />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="WHY CONNECT WITH KRAFENIO" title="A culture shaped by how we work." description="We value the habits that help people do thoughtful work together, wherever they are." align="center" />
          <div className="card-grid card-grid-four career-values-grid">
            {careerValues.map((item) => <ValueCard key={item.title} item={item} />)}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container career-connection-grid">
          <div className="career-connection-copy">
            <p className="eyebrow">STAY CONNECTED</p>
            <h2>Interested in future opportunities?</h2>
            <p>Introduce yourself, tell us about the work you enjoy, and share the kind of challenges you would like to take on. We do not list unverified or unapproved vacancies here.</p>
            <Link className="button button-primary" href="/contact">Contact KRAFENIO <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <Image src="/images/workspace-illustration.svg" alt="A welcoming, collaborative workspace illustration" width={720} height={520} loading="lazy" className="career-connection-image" />
        </div>
      </section>
    </main>
  );
}
