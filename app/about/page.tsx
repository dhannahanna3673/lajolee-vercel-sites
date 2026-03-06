import { SectionIntro } from "@/components/SectionIntro";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container">
        <SectionIntro
          eyebrow="About"
          title="A more polished story for the brand."
          text="This page gives your business a clear, premium introduction and explains the philosophy behind your care."
        />
        <div className="split">
          <div className="card">
            <h3>What this page should communicate</h3>
            <ul className="list">
              <li>Physician-supervised treatments</li>
              <li>Natural-looking, personalized outcomes</li>
              <li>Comfort-first, education-first experience</li>
              <li>Welcoming Palm Coast location</li>
            </ul>
          </div>
          <div className="card">
            <h3>Suggested owner story</h3>
            <p>
              Replace this section with your real founder and provider bio. Add credentials,
              years of experience, your treatment philosophy, and why clients trust your care.
            </p>
            <div className="notice">
              Add a real team photo and provider headshots here when you are ready.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
