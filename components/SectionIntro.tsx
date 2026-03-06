export function SectionIntro({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div style={{ marginBottom: "1.5rem", maxWidth: "760px" }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 style={{ marginTop: ".9rem" }}>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
