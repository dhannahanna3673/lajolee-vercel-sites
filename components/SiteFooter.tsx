import Link from "next/link";
import { site } from "@/components/siteData";

export function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="container footerGrid">
        <div>
          <div className="brand" style={{ marginBottom: ".75rem" }}>{site.name}</div>
          <p>{site.address}</p>
          <p><a href={site.phoneHref}>{site.phoneDisplay}</a><br />{site.email}</p>
          <p>{site.hours.join(" • ")}</p>
        </div>
        <div>
          <h3>Explore</h3>
          <p><Link href="/services">Services</Link></p>
          <p><Link href="/specials">Specials</Link></p>
          <p><Link href="/memberships">Memberships</Link></p>
          <p><Link href="/financing">Financing</Link></p>
        </div>
        <div>
          <h3>Book</h3>
          <p><a href={site.bookingUrl} target="_blank" rel="noreferrer">Online Booking</a></p>
          <p><a href={site.googleMapsUrl} target="_blank" rel="noreferrer">Maps & Directions</a></p>
          <p><Link href="/contact">Contact Page</Link></p>
        </div>
      </div>
    </footer>
  );
}
