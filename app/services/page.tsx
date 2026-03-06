import { SectionIntro } from "@/components/SectionIntro";
import { ServiceGrid } from "@/components/ServiceGrid";

export const metadata = {
  title: "Services"
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <SectionIntro
          eyebrow="Services"
          title="Every treatment gets its own landing page."
          text="This improves search visibility, creates a better client experience, and gives each service a clear booking path."
        />
        <ServiceGrid />
      </div>
    </section>
  );
}
