import type { Metadata } from "next";
import "./globals.css";

const siteUrl = (process.env.APP_URL || "https://krafenio.duckdns.org").replace(/\/+$/, "");
const organizationId = `${siteUrl}/#organization`;

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "KRAFENIO",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/brand/krafenio-mark.png`,
      description:
        "KRAFENIO is a software engineering and technology solutions brand helping businesses design, build, integrate, and improve digital products and workflows.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "KRAFENIO",
      publisher: { "@id": organizationId },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KRAFENIO — Software Engineering & Technology Solutions",
    template: "%s",
  },
  description:
    "KRAFENIO designs, builds, integrates, and improves digital products and technology platforms through thoughtful software engineering.",
  applicationName: "KRAFENIO",
  verification: {
    google: "mFYv93zqWQp824drqoHVYvHhsanzt8QGsOrUGdPLlbQ",
  },
  openGraph: {
    title: "KRAFENIO — Software Engineering & Technology Solutions",
    description: "Engineering ideas into meaningful digital solutions.",
    url: "/",
    siteName: "KRAFENIO",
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
    title: "KRAFENIO — Software Engineering & Technology Solutions",
    description: "Engineering ideas into meaningful digital solutions.",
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
            __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
