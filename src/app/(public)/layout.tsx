import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "KRAFENIO — Software Engineering & Technology Solutions", template: "%s" },
  description: "KRAFENIO designs, builds, integrates, and improves digital products and technology platforms.",
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
