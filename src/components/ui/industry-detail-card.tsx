import type { IndustryDetail } from "@/data/site-content";

export function IndustryDetailCard({ item, index }: { item: IndustryDetail; index: number }) {
  const Icon = item.icon;

  return (
    <article className="industry-detail-card">
      <header className="industry-detail-card-header">
        <span className="card-icon">
          <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div>
          <p className="industry-detail-number">INDUSTRY {String(index + 1).padStart(2, "0")}</p>
          <h2>{item.title}</h2>
          <p className="industry-detail-intro">{item.description}</p>
        </div>
      </header>

      <div className="industry-detail-card-content">
        <section className="industry-detail-block">
          <h3>Business challenges</h3>
          <p>{item.problem}</p>
        </section>
        <section className="industry-detail-block">
          <h3>How KRAFENIO can help</h3>
          <p>{item.howWeHelp}</p>
        </section>
        <section className="industry-detail-block industry-detail-deliverables">
          <h3>Potential solutions and deliverables</h3>
          <ul>
            {item.deliverables.map((deliverable) => (
              <li key={deliverable}>{deliverable}</li>
            ))}
          </ul>
        </section>
      </div>

      <aside className="industry-detail-example">
        <span>REPRESENTATIVE EXAMPLE</span>
        <p>{item.example}</p>
      </aside>

      {item.considerations ? (
        <aside className="industry-detail-note">
          <strong>Important considerations</strong>
          <p>{item.considerations}</p>
        </aside>
      ) : null}
    </article>
  );
}
