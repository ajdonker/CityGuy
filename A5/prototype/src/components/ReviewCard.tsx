import { UserRound } from "lucide-react";

import type { Review } from "../types";

import StarRating from "./StarRating";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const formattedDate = new Date(review.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article
      className="rounded-2xl border
    border-border bg-white p-4"
    >
      <div className="flex items-center gap-3">
        <div
          className="flex size-11 shrink-0
        items-center justify-center rounded-full
        bg-green-100 text-primary"
        >
          <UserRound size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">{review.authorName}</h3>

          <p className="text-xs text-muted">{formattedDate}</p>
        </div>
      </div>

      <div className="mt-3">
        <StarRating rating={review.rating} size={16} />
      </div>

      <p
        className="mt-3 whitespace-pre-wrap
      break-words text-sm leading-relaxed"
      >
        {review.comment}
      </p>

      {review.photos.length > 0 && (
        <div className={`mt-3 grid gap-2 ${review.photos.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
          {review.photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`Review photo ${index + 1}`}
              loading="lazy"
              decoding="async"
              className={`w-full rounded-xl object-cover
              ${review.photos.length === 1 ? "h-44" : "h-28"}`}
            />
          ))}
        </div>
      )}
    </article>
  );
}
