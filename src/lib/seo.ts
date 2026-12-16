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
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "KRAFENIO",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/images/krafenio-social-card.png",
          width: 1200,
          height: 630,
          alt: "KRAFENIO — Software Engineering & Technology Solutions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/krafenio-social-card.png"],
    },
  };
}
