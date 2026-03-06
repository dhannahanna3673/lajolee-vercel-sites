import { site } from "@/components/siteData";

export function MobileBar() {
  return (
    <div className="mobileBar">
      <div className="container mobileBarInner">
        <a className="buttonGhost" href={site.phoneHref}>Call Now</a>
        <a className="button" href={site.bookingUrl} target="_blank" rel="noreferrer">Book Now</a>
      </div>
    </div>
  );
}
