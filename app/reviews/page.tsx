import { ReviewGrid } from "@/components/ReviewGrid";

export const metadata = {
  title: "Reviews"
};

export default function ReviewsPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Reviews</span>
        <h1 style={{ marginTop: ".9rem" }}>Trust-building social proof.</h1>
        <p style={{ maxWidth: "760px" }}>
          Replace these placeholders with your best real Google reviews and link out to your full profile.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <ReviewGrid />
        </div>
      </div>
    </section>
  );
}
