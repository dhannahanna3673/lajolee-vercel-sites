import Link from "next/link";
import { site } from "@/components/siteData";

const navItems = [
  ["Services", "/services"],
  ["Specials", "/specials"],
  ["Memberships", "/memberships"],
  ["Financing", "/financing"],
  ["Reviews", "/reviews"],
  ["Contact", "/contact"]
] as const;

export function SiteHeader() {
  return (
    <header className="siteHeader">
      <div className="container headerInner">
        <Link href="/" className="brand">{site.name}</Link>
        <nav className="nav" aria-label="Primary">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <a className="button" href={site.bookingUrl} target="_blank" rel="noreferrer">Book Now</a>
      </div>
    </header>
  );
}
