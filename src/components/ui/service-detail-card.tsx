import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceDetail } from "@/data/site-content";

export function ServiceDetailCard({ item, index }: { item: ServiceDetail; index: number }) {
  const Icon = item.icon;

  return (
    <article id={item.id} className="service-detail-card" aria-labelledby={`${item.id}-title`}>
      <header className="service-detail-card-header">
        <span className="card-icon">
          <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div>
          <p className="service-detail-number">SERVICE {String(index + 1).padStart(2, "0")}</p>
          <h2 id={`${item.id}-title`}>{item.title}</h2>
          <p className="service-detail-intro">{item.description}</p>
        </div>
      </header>

      <div className="service-detail-card-content">
        <section className="service-detail-block service-detail-problem">
          <h3>The business problem</h3>
          <p>{item.problem}</p>
        </section>
        <section className="service-detail-block service-detail-approach">
          <h3>How we help</h3>
          <p>{item.howWeHelp}</p>
        </section>
        <section className="service-detail-block service-detail-deliverables">
          <h3>Typical deliverables</h3>
          <ul>
            {item.deliverables.map((deliverable) => (
              <li key={deliverable}>{deliverable}</li>
            ))}
          </ul>
        </section>
      </div>

      <aside className="service-detail-example">
        <span>EXAMPLE USE CASE</span>
        <p>{item.example}</p>
      </aside>

      {item.relatedCaseStudy ? (
        <Link
          className="service-related-case-study"
          href={item.relatedCaseStudy.href}
          aria-label={`Read related case study: ${item.relatedCaseStudy.title}`}
        >
          <span>RELATED CASE STUDY</span>
          <strong>{item.relatedCaseStudy.title}</strong>
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      ) : null}
    </article>
  );
}
