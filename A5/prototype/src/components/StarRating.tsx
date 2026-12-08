import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  onChange?: (rating: number) => void;
  size?: number;
  showValue?: boolean;
}

export default function StarRating({
  rating,
  onChange,
  size = 20,
  showValue = true,
}: StarRatingProps) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rating: ${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((value) => {
        const fill = Math.max(0, Math.min(1, rating - value + 1));

        const star = (
          <span className="relative inline-flex" aria-hidden="true">
            <Star size={size} className="text-gray-300" />

            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star size={size} className="fill-rating text-rating" />
            </span>
          </span>
        );

        return onChange ? (
          <button
            key={value}
            type="button"
            aria-label={`Rate ${value} stars`}
            aria-pressed={rating === value}
            className="flex min-h-11 min-w-11
            items-center justify-center"
            onClick={() => onChange(value)}
          >
            {star}
          </button>
        ) : (
          <span key={value}>{star}</span>
        );
      })}

      {showValue && (
        <span className="ml-1 text-sm font-semibold">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
