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
      className="w-full rounded-2xl border
      border-border bg-white p-4 text-left
      transition-colors hover:border-primary"
    >
      <div className="flex items-start gap-3">
        <PlaceImage place={place} className="size-20 shrink-0 rounded-xl" />

        <div className="min-w-0 flex-1">
          <h3 className="font-bold">{place.name}</h3>

          <div className="mt-1">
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
            className="h-2 overflow-hidden
          rounded-full bg-gray-100"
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
