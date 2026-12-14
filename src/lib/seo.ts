import type { Metadata } from "next";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "KRAFENIO",
      type: "website",
      images: [{ url: "/images/krafenio-social-card.png", width: 1200, height: 630, alt: "KRAFENIO — Software Engineering & Technology Solutions" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/krafenio-social-card.png"],
    },
  };
}
