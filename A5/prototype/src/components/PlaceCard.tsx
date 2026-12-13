import { MapPin, ChevronRight } from "lucide-react";

import type { Place, PlaceFeature } from "../types";

import { featureLabels } from "../data/mockData";

import { useApp } from "../hooks/useApp";

import { getMatchPercentage } from "../services/recommendation";

import { getPlaceRating } from "../services/placeService";

import FeatureChip from "./FeatureChip";
import StarRating from "./StarRating";
import PlaceImage from "./PlaceImage";

interface PlaceCardProps {
  place: Place;
  selectedFeatures?: PlaceFeature[];
  onClick: () => void;
}

export default function PlaceCard({
  place,
  selectedFeatures = [],
  onClick,
}: PlaceCardProps) {
  const { data } = useApp();

  const rating = getPlaceRating(place, data.reviews);

  const match = getMatchPercentage(place, selectedFeatures);

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-lg border
      border-border bg-surface p-3 text-left
      transition-colors hover:border-primary hover:bg-background"
    >
      <div className="flex items-start gap-3">
        <PlaceImage place={place} className="size-22 shrink-0 rounded-lg" />

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-base font-semibold">{place.name}</h3>

          <div className="mt-1.5">
            <StarRating rating={rating} size={14} />
          </div>

          <div
            className="mt-2 flex items-center
          gap-1 text-xs text-muted"
          >
            <MapPin size={14} />
            {place.distance} km away
          </div>
        </div>

        <ChevronRight size={20} className="shrink-0 text-muted" />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {place.features.map((feature) => (
          <FeatureChip key={feature} label={featureLabels[feature]} />
        ))}
      </div>

      {selectedFeatures.length > 0 && (
        <div className="mt-4">
          <div
            className="mb-1 flex justify-between
          text-xs font-medium"
          >
            <span>Matches your needs</span>

            <span className="text-primary">{match}%</span>
          </div>

          <div
          className="h-1 overflow-hidden
          rounded-full bg-background"
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${match}%` }}
            />
          </div>
        </div>
      )}
    </button>
  );
}
