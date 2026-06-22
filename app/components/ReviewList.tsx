// app/components/ReviewList.tsx
import type { Review } from "@/app/rezension/page";

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <p className="text-gray-600 border rounded-lg p-4">
        Es gibt noch keine Rezensionen. Schreibe den ersten Kommentar!
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map(review => (
        <article key={review.id} className="bg-white rounded-lg shadow-md p-4">
          <p className="text-gray-800 whitespace-pre-wrap break-words">{review.text}</p>
          <p className="text-sm text-gray-600 mt-3">— {review.name}</p>
        </article>
      ))}
    </div>
  );
}