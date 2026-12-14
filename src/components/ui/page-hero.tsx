import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  compact?: boolean;
};

export function PageHero({ eyebrow, title, description, imageSrc, imageAlt = "", compact = false }: PageHeroProps) {
  return (
    <section className={compact ? "page-hero page-hero-compact" : "page-hero"}>
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-hero-description">{description}</p>
        </div>
        {imageSrc ? (
          <div className="page-hero-art">
            <Image src={imageSrc} alt={imageAlt} width={760} height={560} priority className="page-hero-image" />
          </div>
        ) : (
          <div className="page-hero-art page-hero-art-abstract" aria-hidden="true">
            <div className="abstract-orbit abstract-orbit-one" />
            <div className="abstract-orbit abstract-orbit-two" />
            <div className="abstract-core"><span>K</span></div>
            <div className="abstract-chip abstract-chip-one">BUILD</div>
            <div className="abstract-chip abstract-chip-two">INTEGRATE</div>
          </div>
        )}
      </div>
    </section>
  );
}
