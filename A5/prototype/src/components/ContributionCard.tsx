import { Star, Flag, MapPin, CalendarDays, ChevronRight } from "lucide-react";

import { useNavigate } from "react-router-dom";

import StarRating from "./StarRating";
import StatusBadge from "./StatusBadge";
import PlaceImage from "./PlaceImage";

import { getPlaceById } from "../services/placeService";

import { formatDate } from "../services/contributionService";

import type { Contribution } from "../services/contributionService";

interface ContributionCardProps {
  contribution: Contribution;
}

export default function ContributionCard({
  contribution,
}: ContributionCardProps) {
  const navigate = useNavigate();

  const { item } = contribution;

  const place = getPlaceById(item.placeId);

  return (
    <article
      className="space-y-4 border-b border-border bg-surface pt-4 first:pt-0"
    >
      {/* Contribution type */}
      <div
        className="flex items-center
      justify-between gap-2"
      >
        {contribution.type === "review" ? (
          <span
            className="flex items-center
          gap-2 text-sm font-medium
          text-muted"
          >
            <Star size={18} />
            Post
          </span>
        ) : (
          <span
            className="flex items-center
          gap-2 text-sm font-medium
          text-primary"
          >
            <Flag size={18} />
            Report
          </span>
        )}

        <div
          className="flex items-center
        gap-1 text-xs text-muted"
        >
          <CalendarDays size={14} />

          {formatDate(item.createdAt)}
        </div>
      </div>

      {/* Contribution content */}
      {contribution.type === "review" ? (
        <section className="space-y-3">
          <StarRating rating={contribution.item.rating} size={18} />

          <p
            className="whitespace-pre-wrap
          break-words text-sm leading-relaxed"
          >
            {contribution.item.comment}
          </p>
        </section>
      ) : (
        <section className="space-y-3">
          <h3 className="break-words font-semibold">{contribution.item.title}</h3>

          <p
            className="whitespace-pre-wrap
          break-words text-sm leading-relaxed
          text-muted"
          >
            {contribution.item.description}
          </p>

          <StatusBadge status={contribution.item.status} />
        </section>
      )}

      {/* Attached photos */}
      {item.photos.length > 0 && (
        <div className={`grid gap-2 ${item.photos.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
          {item.photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`Contribution photo ${index + 1}`}
              loading="lazy"
              className={`w-full rounded-lg object-cover
              ${item.photos.length === 1 ? "h-44" : "aspect-square"}`}
            />
          ))}
        </div>
      )}

      {/* Place information */}
      <button
        type="button"
        disabled={!place}
        onClick={() => {
          if (place) {
            navigate(`/places/${place.id}`);
          }
        }}
        className="flex min-h-12 w-full
        items-center gap-3 border-t border-border
        py-3 text-left
        disabled:opacity-50"
      >
        {place ? (
          <PlaceImage
            place={place}
            photos={item.photos}
            className="size-14 shrink-0 rounded-lg"
          />
        ) : (
          <MapPin size={18} className="shrink-0 text-primary" />
        )}

        <span
          className="min-w-0 flex-1 break-words
        text-sm font-medium text-text-main"
        >
          {place?.name ?? "Unknown place"}
        </span>

        <ChevronRight size={18} className="text-primary" />
      </button>
    </article>
  );
}
