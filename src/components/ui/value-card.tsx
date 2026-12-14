import type { IconContent } from "@/data/site-content";

export function ValueCard({ item, compact = false }: { item: IconContent; compact?: boolean }) {
  const Icon = item.icon;
  return (
    <article className={compact ? "value-card value-card-compact" : "value-card"}>
      <span className="value-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}
