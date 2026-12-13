import { useState } from "react";

import { Trees, Coffee, Building2, Bike } from "lucide-react";

import type { Place } from "../types";
import { useApp } from "../hooks/useApp";
import { getPlaceImageSources, getPlacePhotos } from "../services/placeService";

interface PlaceImageProps {
  place: Place;
  className?: string;
  photos?: string[];
}

const categoryIcons = {
  park: Trees,
  cafe: Coffee,
  facility: Building2,
  activity: Bike,
};

export default function PlaceImage({
  place,
  className = "h-56 w-full",
  photos,
}: PlaceImageProps) {
  const { data } = useApp();
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const sources = getPlaceImageSources(
    place,
    photos ?? getPlacePhotos(data.reviews, place.id, data.reports),
  );
  const source = sources.find((image) => !failedImages.includes(image));

  const Icon = categoryIcons[place.category];

  if (!source) {
    return (
      <div
        role="img"
        aria-label={`${place.name} illustration`}
        className={`
          flex flex-col items-center
          justify-center gap-3
          bg-green-100 text-primary
          ${className}
        `}
      >
        <Icon strokeWidth={1.5} className="size-1/2 max-h-16 max-w-16" />
      </div>
    );
  }

  return (
    <img
      src={source}
      alt={place.name}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: source === place.image ? place.imagePosition : undefined }}
      onError={() => setFailedImages((previous) => [...previous, source])}
      className={`object-cover ${className}`}
    />
  );
}
