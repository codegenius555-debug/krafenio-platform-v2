import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { Metadata } from "next";

export default function PublicLayout({children}:{children:React.ReactNode}){return <><SiteHeader/>{children}<SiteFooter/></>}

export const metadata: Metadata = {
  title: {
    default: "Krafenio | Technology and Business Solutions",
    template: "%s | Krafenio",
  },

  description:
    "Krafenio empowers businesses with innovative technology solutions, custom software development, and digital services that drive growth, efficiency, and long-term success.",

  verification: {
    google: "mFYv93zqWQp824drqoHVYvHhsanzt8QGsOrUGdPLlbQ",
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Krafenio",
    description: "Technology and business solutions.",
    url: "https://krafenio.duckdns.org",
    siteName: "Krafenio",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};