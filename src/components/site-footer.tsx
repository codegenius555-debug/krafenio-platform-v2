import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/data/site-content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link href="/" aria-label="KRAFENIO home" className="footer-logo-link">
              <Image src="/brand/krafenio-logo.png" alt="KRAFENIO" width={520} height={174} className="footer-logo" />
            </Link>
            <p className="footer-tagline">Passion in Every Line of Code.</p>
            <p className="footer-slogan">Engineering Without Borders.</p>
          </div>
          <div className="footer-links-block">
            <h2>Explore</h2>
            <div className="footer-links">
              {navigation.map((item) => (
                <Link href={item.href} key={item.href}>{item.label}</Link>
              ))}
            </div>
          </div>
          <div className="footer-contact-block">
            <h2>Have a project in mind?</h2>
            <p>Tell us what you are working toward. We would be glad to hear about it.</p>
            <Link href="/contact" className="footer-contact-link">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} KRAFENIO. All rights reserved.</p>
          <div className="footer-legal-links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
