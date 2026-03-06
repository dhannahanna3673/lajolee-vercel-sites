import { reviews } from "@/components/siteData";

export function ReviewGrid() {
  return (
    <div className="grid grid-3">
      {reviews.map((review) => (
        <article key={review.name} className="card">
          <p className="review">“{review.quote}”</p>
          <strong>{review.name}</strong>
        </article>
      ))}
    </div>
  );
}
