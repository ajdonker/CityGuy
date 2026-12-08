import { useState } from "react";

import { Trees, Coffee, Building2, Bike } from "lucide-react";

import type { Place } from "../types";

interface PlaceImageProps {
  place: Place;
  className?: string;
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
}: PlaceImageProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  const Icon = categoryIcons[place.category];

  if (!place.image || failedImage === place.image) {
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
      src={place.image}
      alt={place.name}
      onError={() => setFailedImage(place.image)}
      className={`object-cover ${className}`}
    />
  );
}
