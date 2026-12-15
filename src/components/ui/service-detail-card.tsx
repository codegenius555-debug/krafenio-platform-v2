import type { ServiceDetail } from "@/data/site-content";

export function ServiceDetailCard({ item, index }: { item: ServiceDetail; index: number }) {
  const Icon = item.icon;

  return (
    <article className="service-detail-card">
      <header className="service-detail-card-header">
        <span className="card-icon">
          <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div>
          <p className="service-detail-number">SERVICE {String(index + 1).padStart(2, "0")}</p>
          <h2>{item.title}</h2>
          <p className="service-detail-intro">{item.description}</p>
        </div>
      </header>

      <div className="service-detail-card-content">
        <section className="service-detail-block">
          <h3>The business problem</h3>
          <p>{item.problem}</p>
        </section>
        <section className="service-detail-block">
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
    </article>
  );
}
