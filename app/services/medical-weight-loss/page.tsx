import Link from "next/link";
import { FAQ } from "@/components/FAQ";
import { site } from "@/components/siteData";

export const metadata = {
  title: "Medical Weight Loss"
};

export default function Page() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Service</span>
        <h1 style={{ marginTop: ".9rem" }}>Medical Weight Loss</h1>
        <p style={{ maxWidth: "760px" }}>Structured support for long-term wellness goals. Use this page to explain your program structure, who it is for, and what clients can expect during follow-up.</p>

        <div className="split" style={{ marginTop: "1.5rem" }}>
          <article className="card">
            <h3>What this helps with</h3>
            <ul className="list">
                  <li>Personalized planning</li>
                  <li>Medical oversight</li>
                  <li>Lifestyle support</li>
            </ul>
          </article>
          <article className="card highlight">
            <h3>Pricing</h3>
            <div className="price">Custom program pricing</div>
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
