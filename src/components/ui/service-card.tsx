import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { IconContent } from "@/data/site-content";

export function ServiceCard({ item, linked = false }: { item: IconContent; linked?: boolean }) {
  const Icon = item.icon;
  const content = (
    <>
      <span className="card-icon"><Icon size={23} strokeWidth={1.8} aria-hidden="true" /></span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      {linked ? <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span> : null}
    </>
  );
  return linked ? <Link href="/services" className="feature-card feature-card-link">{content}</Link> : <article className="feature-card">{content}</article>;
}
