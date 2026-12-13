import { UserRound } from "lucide-react";

import type { Review } from "../types";

import StarRating from "./StarRating";
import UserAvatar from "./UserAvatar";
import { useApp } from "../hooks/useApp";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const { data } = useApp();
  const formattedDate = new Date(review.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article
      className="border-b border-border bg-surface py-4"
    >
      <div className="flex items-center gap-3">
        {review.userId === data.user.id ? (
          <UserAvatar user={data.user} className="size-11" />
        ) : (
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-muted">
            <UserRound size={22} aria-hidden="true" />
          </div>
        )}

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
              className={`w-full rounded-lg object-cover
              ${review.photos.length === 1 ? "h-44" : "h-28"}`}
            />
          ))}
        </div>
      )}
    </article>
  );
}
