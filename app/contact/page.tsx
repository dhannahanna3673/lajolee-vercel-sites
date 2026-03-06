import { site } from "@/components/siteData";

export const metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Contact</span>
        <h1 style={{ marginTop: ".9rem" }}>Contact and booking, simplified.</h1>
        <div className="split" style={{ marginTop: "1.5rem" }}>
          <article className="card">
            <h3>Visit</h3>
            <p>{site.address}</p>
            <p>{site.hours.join(" • ")}</p>
            <p><a href={site.phoneHref}>{site.phoneDisplay}</a><br />{site.email}</p>
          </article>
          <article className="card highlight">
            <h3>Quick actions</h3>
            <div className="buttonRow">
              <a className="button" href={site.bookingUrl} target="_blank" rel="noreferrer">Book Online</a>
              <a className="buttonGhost" href={site.phoneHref}>Call Now</a>
            </div>
            <p style={{ marginTop: "1rem" }}>
              You can also embed a map, add a short contact form, or connect your booking system directly on this page.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
