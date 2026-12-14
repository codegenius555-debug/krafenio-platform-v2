import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteNavigation } from "@/components/site-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-link" aria-label="KRAFENIO home">
          <Image src="/brand/krafenio-mark.png" alt="" width={48} height={48} priority className="brand-mark" />
          <span className="brand-wordmark">KRAFENIO<span>.</span></span>
        </Link>
        <SiteNavigation />
        <Link className="button button-primary header-cta" href="/contact">
          Get in Touch <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
