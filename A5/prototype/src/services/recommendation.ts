import { places } from "../data/mockData";

import type { Place, PlaceCategory, PlaceFeature } from "../types";

export interface SearchOptions {
  query?: string;
  category?: PlaceCategory;
  features?: PlaceFeature[];
}

const featureKeywords: Record<PlaceFeature, string[]> = {
  quiet: ["quiet", "peaceful", "calm", "relax", "silent"],
  benches: ["bench", "benches", "sit", "seating", "rest"],
  "drinking-fountain": ["water", "fountain", "drink"],
  accessible: ["accessible", "wheelchair", "disabled"],
  shade: ["shade", "shadow", "cool"],
  wifi: ["wifi", "wi-fi", "internet"],
  restroom: ["restroom", "toilet", "bathroom", "wc"],
};

export function extractFeatures(text: string): PlaceFeature[] {
  const normalizedText = text.toLowerCase();

  return (Object.keys(featureKeywords) as PlaceFeature[]).filter((feature) =>
    featureKeywords[feature].some((keyword) =>
      normalizedText.includes(keyword),
    ),
  );
}

export function searchPlaces({
  query = "",
  category,
  features = [],
}: SearchOptions = {}): Place[] {
  const normalizedQuery = query.trim().toLowerCase();

  return places
    .filter((place) => {
      if (category && place.category !== category) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchableText = [
        place.name,
        place.description,
        place.address,
        place.category,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    })
    .map((place) => ({
      place,
      score: features.filter((feature) => place.features.includes(feature))
        .length,
    }))
    .filter(({ score }) => features.length === 0 || score > 0)
    .sort((a, b) => {
      if (a.score !== b.score) {
        return b.score - a.score;
      }

      return a.place.distance - b.place.distance;
    })
    .map(({ place }) => place);
}

export function getMatchPercentage(
  place: Place,
  features: PlaceFeature[],
): number {
  if (features.length === 0) {
    return 100;
  }

  const matched = features.filter((feature) =>
    place.features.includes(feature),
  ).length;

  return Math.round((matched / features.length) * 100);
}
