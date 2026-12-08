import { places } from "../data/mockData";

import type { Place, Review } from "../types";

export function getPlaceById(placeId: string | undefined): Place | undefined {
  return places.find((place) => place.id === placeId);
}

export function getPlaceReviews(placeId: string, reviews: Review[]): Review[] {
  return reviews
    .filter((review) => review.placeId === placeId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
}

export function getPlaceRating(place: Place, reviews: Review[]): number {
  const placeReviews = getPlaceReviews(place.id, reviews);

  if (placeReviews.length === 0) {
    return place.rating;
  }

  const total = placeReviews.reduce((sum, review) => sum + review.rating, 0);

  return Number((total / placeReviews.length).toFixed(1));
}

export function getPlacePhotos(reviews: Review[], placeId: string): string[] {
  return getPlaceReviews(placeId, reviews).flatMap((review) => review.photos);
}
