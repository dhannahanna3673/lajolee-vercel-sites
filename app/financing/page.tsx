import { site } from "@/components/siteData";

export const metadata = {
  title: "Financing"
};

export default function FinancingPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Financing & Rewards</span>
        <h1 style={{ marginTop: ".9rem" }}>Flexible payment options should feel simple.</h1>
        <div className="grid grid-3" style={{ marginTop: "1.5rem" }}>
          <article className="card">
            <h3>Cherry Financing</h3>
            <p>Use this card to explain that clients can split payments over time.</p>
            <a className="buttonGhost" href={site.financingUrl} target="_blank" rel="noreferrer">Apply with Cherry</a>
          </article>
          <article className="card">
            <h3>Allē Rewards</h3>
            <p>Highlight the rewards opportunity and any eligible treatments.</p>
          </article>
          <article className="card">
            <h3>Aspire Rewards</h3>
            <p>Give Dysport clients a clear place to learn about this rewards option.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
