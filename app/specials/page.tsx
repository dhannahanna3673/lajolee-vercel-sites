import { site } from "@/components/siteData";

export const metadata = {
  title: "Specials"
};

export default function SpecialsPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Special Offers</span>
        <h1 style={{ marginTop: ".9rem" }}>Weekly specials that are easy to find.</h1>
        <div className="grid grid-2" style={{ marginTop: "1.5rem" }}>
          <article className="card highlight">
            <h3>Wednesday Wrinkle Relaxer Special</h3>
            <div className="price">$10.99 / unit</div>
            <p>Make this one of the clearest calls to action on the site.</p>
            <a className="button" href={site.bookingUrl} target="_blank" rel="noreferrer">Book This Special</a>
          </article>
          <article className="card">
            <h3>Thursday Signature Facial</h3>
            <div className="price">$65</div>
            <p>Perfect for a treatment-focused promo card with one-tap booking.</p>
            <a className="buttonGhost" href={site.bookingUrl} target="_blank" rel="noreferrer">Reserve Facial</a>
          </article>
        </div>
      </div>
    </section>
  );
}
