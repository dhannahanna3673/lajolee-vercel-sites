import Link from "next/link";
import { FAQ } from "@/components/FAQ";
import { site } from "@/components/siteData";

export const metadata = {
  title: "Wrinkle Relaxers"
};

export default function Page() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Service</span>
        <h1 style={{ marginTop: ".9rem" }}>Wrinkle Relaxers</h1>
        <p style={{ maxWidth: "760px" }}>Smooth fine lines with a personalized plan. Wrinkle relaxers can soften common expression lines while keeping results natural and balanced. A consultation helps determine treatment areas and your estimated number of units.</p>

        <div className="split" style={{ marginTop: "1.5rem" }}>
          <article className="card">
            <h3>What this helps with</h3>
            <ul className="list">
                  <li>Forehead lines</li>
                  <li>Frown lines</li>
                  <li>Crow’s feet</li>
            </ul>
          </article>
          <article className="card highlight">
            <h3>Pricing</h3>
            <div className="price">$10.99 / unit</div>
            <p>Use this block for exact pricing, treatment notes, or package information.</p>
            <div className="buttonRow">
              <a className="button" href={site.bookingUrl} target="_blank" rel="noreferrer">Book Consultation</a>
              <Link className="buttonGhost" href="/contact">Ask a Question</Link>
            </div>
          </article>
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <FAQ
            items={[
              {
                q: "What should clients expect?",
                a: "Use this answer area for a short, simple overview of consultation, treatment time, downtime, and follow-up."
              },
              {
                q: "Who is a good candidate?",
                a: "Explain the type of client this treatment may help and when a consultation is the best next step."
              },
              {
                q: "How do I book?",
                a: "Direct visitors to your online booking link or your office phone number for scheduling help."
              }
            ]}
          />
        </div>
      </div>
    </section>
  );
}
