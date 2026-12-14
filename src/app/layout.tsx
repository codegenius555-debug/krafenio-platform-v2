import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.APP_URL || "https://krafenio.duckdns.org";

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
    images: [{ url: "/images/krafenio-social-card.png", width: 1200, height: 630, alt: "KRAFENIO — Software Engineering & Technology Solutions" }],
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
      <body>{children}</body>
    </html>
  );
}
