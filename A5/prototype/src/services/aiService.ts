import { places, featureLabels } from "../data/mockData";

import type { Place, PlaceCategory, PlaceFeature, Review } from "../types";

import { getPlaceRating } from "./placeService";

export interface UserIntent {
  category?: PlaceCategory;
  features: PlaceFeature[];
  preferNearby: boolean;
  preferHighestRated: boolean;
}

interface AIResponse {
  content: string;
  recommendedPlaceIds?: string[];
}

const featureKeywords: Record<PlaceFeature, string[]> = {
  quiet: ["quiet", "peaceful", "calm", "relax", "relaxing", "silent"],

  benches: ["bench", "benches", "seating", "sit", "rest"],

  "drinking-fountain": [
    "drinking water",
    "water fountain",
    "drinking fountain",
    "fountain",
    "water",
  ],

  accessible: ["accessible", "wheelchair", "accessibility", "step-free"],

  shade: ["shade", "shaded", "shelter"],

  wifi: ["wifi", "wi-fi", "internet"],

  restroom: ["toilet", "restroom", "bathroom", "wc"],
};

const categoryKeywords: Record<PlaceCategory, string[]> = {
  park: ["park", "parks", "garden", "gardens", "green space", "nature"],

  cafe: ["cafe", "café", "coffee", "coffee shop"],

  facility: ["facility", "facilities", "campus", "library", "public building"],

  activity: [
    "sport",
    "sports",
    "exercise",
    "fitness",
    "workout",
    "activity",
    "activities",
  ],
};

function containsKeyword(text: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

function containsAny(text: string, keywords: string[]): boolean {
  return keywords.some((keyword) => containsKeyword(text, keyword));
}

export function extractIntent(message: string): UserIntent {
  const text = message.toLowerCase().trim();

  const features = (Object.keys(featureKeywords) as PlaceFeature[]).filter(
    (feature) => containsAny(text, featureKeywords[feature]),
  );

  const category = (Object.keys(categoryKeywords) as PlaceCategory[]).find(
    (item) => containsAny(text, categoryKeywords[item]),
  );

  return {
    category,
    features,

    preferNearby: containsAny(text, [
      "nearby",
      "near me",
      "closest",
      "nearest",
      "close",
    ]),

    preferHighestRated: containsAny(text, [
      "best",
      "highest rated",
      "top rated",
      "popular",
    ]),
  };
}

function getMatchScore(place: Place, features: PlaceFeature[]): number {
  if (features.length === 0) {
    return 100;
  }

  const matched = features.filter((feature) =>
    place.features.includes(feature),
  );

  return Math.round((matched.length / features.length) * 100);
}

export function recommendPlaces(
  intent: UserIntent,
  reviews: Review[],
): Place[] {
  let results = [...places];

  if (intent.category) {
    results = results.filter((place) => place.category === intent.category);
  }

  if (intent.features.includes("accessible")) {
    results = results.filter((place) => place.features.includes("accessible"));
  }

  if (intent.features.length > 0) {
    results = results.filter(
      (place) => getMatchScore(place, intent.features) > 0,
    );
  }

  results.sort((a, b) => {
    const scoreDifference =
      getMatchScore(b, intent.features) - getMatchScore(a, intent.features);

    if (scoreDifference !== 0) {
      return scoreDifference;
    }

    if (intent.preferNearby) {
      return a.distance - b.distance;
    }

    if (intent.preferHighestRated) {
      return getPlaceRating(b, reviews) - getPlaceRating(a, reviews);
    }

    return a.distance - b.distance;
  });

  return results.slice(0, 3);
}

export function generateAIResponse(
  message: string,
  reviews: Review[],
): AIResponse {
  const text = message.toLowerCase().trim();

  if (/^(hi|hello|hey|good morning)[!.?]*$/.test(text)) {
    return {
      content:
        "Hello! I can help you find parks, cafés, public facilities and outdoor activities. What kind of place are you looking for?",
    };
  }

  if (/^(thanks|thank you|thank you very much)[!.?]*$/.test(text)) {
    return {
      content:
        "You're welcome! Let me know if you need help finding another place.",
    };
  }

  const intent = extractIntent(message);

  const hasIntent =
    Boolean(intent.category) ||
    intent.features.length > 0 ||
    intent.preferNearby ||
    intent.preferHighestRated;

  if (!hasIntent) {
    return {
      content:
        "Could you tell me a little more about what you need? For example, a quiet park with benches, a café with Wi-Fi, or a nearby outdoor fitness area.",
    };
  }

  const recommendations = recommendPlaces(intent, reviews);

  if (recommendations.length === 0) {
    return {
      content:
        "I couldn't find a place matching those requirements in the current City Guy database. Try changing the type of place or removing one of your requirements.",
    };
  }

  const requirements = intent.features
    .map((feature) => featureLabels[feature])
    .join(", ");

  const perfectMatches = recommendations.filter(
    (place) => getMatchScore(place, intent.features) === 100,
  );

  let content = "";

  if (perfectMatches.length === 0) {
    content =
      `I couldn't find an exact match for ${requirements}. ` +
      "However, these places match some of your needs:";
  } else if (requirements) {
    const hasPartialMatches = perfectMatches.length < recommendations.length;

    content =
      `I found places that match your needs: ${requirements}. ` +
      (hasPartialMatches
        ? "Some additional options only match part of your request. Check their facilities before visiting."
        : "Here are the best available options.");
  } else {
    content = "Here are some places that match your request:";
  }

  return {
    content,

    recommendedPlaceIds: recommendations.map((place) => place.id),
  };
}
