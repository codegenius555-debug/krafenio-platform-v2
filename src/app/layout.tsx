import type { Metadata } from "next";
import "./globals.css";

const siteUrl = (process.env.APP_URL || "https://krafenio.duckdns.org").replace(/\/$/, "");
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "KRAFENIO",
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/brand/krafenio-mark.png`,
  },
  image: `${siteUrl}/images/krafenio-social-card.png`,
  description:
    "KRAFENIO is a software engineering and technology solutions brand focused on custom software, AI and workflow automation, cloud and DevOps, data engineering, software testing, and systems integration.",
  slogan: "Passion in Every Line of Code.",
  knowsAbout: [
    "Software engineering",
    "Custom software development",
    "AI and workflow automation",
    "Cloud computing and DevOps",
    "Data engineering",
    "Software testing and quality engineering",
    "Systems integration and API development",
  ],
};
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "KRAFENIO",
  alternateName: "Krafenio",
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: "en",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KRAFENIO | Software Engineering & Technology Solutions",
    template: "%s",
  },
  description:
    "KRAFENIO designs, builds, integrates, and improves business software through practical software engineering, AI automation, cloud and DevOps, data engineering, and systems integration.",
  applicationName: "KRAFENIO",
  referrer: "strict-origin-when-cross-origin",
  category: "technology",
  alternates: { canonical: "/" },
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
  icons: {
    icon: [{ url: "/brand/krafenio-mark.png", type: "image/png" }],
    shortcut: ["/brand/krafenio-mark.png"],
  },
  verification: {
    google: "mFYv93zqWQp824drqoHVYvHhsanzt8QGsOrUGdPLlbQ",
  },
  openGraph: {
    title: "KRAFENIO | Software Engineering & Technology Solutions",
    description:
      "Practical software engineering, AI automation, cloud and DevOps, data engineering, and systems integration for business.",
    url: "/",
    siteName: "KRAFENIO",
    type: "website",
    locale: "en_US",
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
    title: "KRAFENIO | Software Engineering & Technology Solutions",
    description:
      "Practical software engineering and technology solutions for business.",
    images: ["/images/krafenio-social-card.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, websiteSchema]).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
