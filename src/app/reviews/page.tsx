;

import { reviews } from "../lib/data";
import TestimonialCard from "../components/testimonialCard";

export default function Reviews() {
  return (
    <div>
      <h2 className="text-3xl font-bold">Reviews</h2>
      <div className="grid gap-4 mt-4 md:grid-cols-2">
        {reviews.map(r => (
          <TestimonialCard key={r.id} name={r.name} text={r.text} />
        ))}
      </div>
    </div>
  );
}
