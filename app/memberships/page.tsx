export const metadata = {
  title: "Memberships"
};

export default function MembershipsPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Memberships</span>
        <h1 style={{ marginTop: ".9rem" }}>Bank Your Botox & Dysport</h1>
        <div className="split" style={{ marginTop: "1.5rem" }}>
          <article className="card highlight">
            <h3>Member benefits</h3>
            <ul className="list">
              <li>Preferred member pricing</li>
              <li>10% off regular-priced services</li>
              <li>Great for repeat wrinkle relaxer clients</li>
            </ul>
          </article>
          <article className="card">
            <h3>Friend & family details</h3>
            <ul className="list">
              <li>Minimum purchase of 30 units</li>
              <li>Must attend the appointment together</li>
              <li>Use this section for exact program rules</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
