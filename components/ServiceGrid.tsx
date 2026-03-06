import Link from "next/link";
import { services } from "@/components/siteData";

export function ServiceGrid() {
  return (
    <div className="grid grid-3">
      {services.map((service) => (
        <article key={service.slug} className="card serviceCard">
          <h3>{service.name}</h3>
          <div className="price">{service.price}</div>
          <p>{service.teaser}</p>
          <ul className="list">
            {service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <div style={{ marginTop: "auto", paddingTop: ".5rem" }}>
            <Link href={`/services/${service.slug}`} className="buttonGhost">View service</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
