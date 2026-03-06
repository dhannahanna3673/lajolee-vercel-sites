type FAQItem = {
  q: string;
  a: string;
};

export function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <div className="card">
      {items.map((item) => (
        <details className="faqItem" key={item.q}>
          <summary style={{ cursor: "pointer", fontWeight: 700 }}>{item.q}</summary>
          <p style={{ marginTop: ".75rem" }}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
