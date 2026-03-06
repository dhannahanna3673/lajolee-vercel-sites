import Link from "next/link";
import { SectionIntro } from "@/components/SectionIntro";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ReviewGrid } from "@/components/ReviewGrid";
import { site } from "@/components/siteData";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container heroWrap">
          <div>
            <span className="eyebrow">Palm Coast, Florida</span>
            <h1>Natural results, personalized care.</h1>
            <p>
              Physician-supervised aesthetics and wellness designed around your goals.
              Explore wrinkle relaxers, facials, medical weight loss, hormone therapy,
              and peptide wellness in one clean, modern experience.
            </p>
            <div className="buttonRow">
              <a className="button" href={site.bookingUrl} target="_blank" rel="noreferrer">Book Consultation</a>
              <Link className="buttonGhost" href="/services">View Services</Link>
            </div>
            <ul className="kickerList">
              <li>5-star client experience</li>
              <li>Cherry financing available</li>
              <li>Mobile-friendly booking</li>
            </ul>
          </div>
          <div className="heroPanel">
            <span className="eyebrow">Featured Special</span>
            <h3 style={{ marginTop: ".9rem" }}>Wrinkle Relaxers</h3>
            <div className="price">$10.99 / unit</div>
            <p>Customized treatment planning for forehead lines, frown lines, and crow’s feet.</p>
            <ul className="list">
              <li>Wednesday special highlighted on the homepage</li>
              <li>Fast treatment with minimal downtime</li>
              <li>Designed to look smooth, refreshed, and natural</li>
            </ul>
            <div className="buttonRow">
              <Link className="buttonGhost" href="/services/wrinkle-relaxers">Learn More</Link>
              <a className="button" href={site.phoneHref}>Call {site.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Services"
            title="A cleaner, higher-converting services experience."
            text="This redesign makes it easier for clients to understand what you offer, what each service helps with, and how to book."
          />
          <ServiceGrid />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="card highlight">
            <span className="eyebrow">Memberships</span>
            <h2 style={{ marginTop: ".9rem" }}>Bank Your Botox & Dysport</h2>
            <p>
              Highlight your member pricing, 10% off regular services, and your friend-and-family value in a way that is easy to scan.
            </p>
            <ul className="list">
              <li>Member pricing for wrinkle relaxers</li>
              <li>10% off regular-priced services</li>
              <li>Can be paired with rewards programs where eligible</li>
            </ul>
            <div className="buttonRow">
              <Link className="buttonGhost" href="/memberships">See Memberships</Link>
            </div>
          </div>

          <div className="card">
            <span className="eyebrow">Financing & Rewards</span>
            <h2 style={{ marginTop: ".9rem" }}>Make payment options clear.</h2>
            <p>
              Clients should immediately see that flexible payment is available. This section gives Cherry, Allē, and Aspire their own place instead of hiding them in small text.
            </p>
            <ul className="list">
              <li>Cherry financing</li>
              <li>Allē rewards</li>
              <li>Aspire rewards</li>
            </ul>
            <div className="buttonRow">
              <Link className="buttonGhost" href="/financing">View Financing</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Specials"
            title="Weekly promotions deserve their own spotlight."
            text="The current value offers should be visible early in the page so visitors do not have to hunt for them."
          />
          <div className="grid grid-2">
            <article className="card">
              <h3>Wednesday Wrinkle Relaxer Special</h3>
              <div className="price">$10.99 / unit</div>
              <p>Lead with the exact price and make booking one tap away.</p>
            </article>
            <article className="card">
              <h3>Thursday Signature Facial</h3>
              <div className="price">$65</div>
              <p>Clear promo copy with a direct path to book the treatment.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Reviews"
            title="Trust should show up before people scroll too far."
            text="Client feedback can be used as social proof throughout the site, especially near calls to action."
          />
          <ReviewGrid />
        </div>
      </section>

      <section className="section">
        <div className="container card">
          <span className="eyebrow">Visit</span>
          <h2 style={{ marginTop: ".9rem" }}>Ready to book?</h2>
          <p>
            {site.address}<br />
            {site.hours.join(" • ")}
          </p>
          <div className="buttonRow">
            <a className="button" href={site.bookingUrl} target="_blank" rel="noreferrer">Book Consultation</a>
            <a className="buttonGhost" href={site.phoneHref}>Call {site.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
