import { places } from "../data/mockData";

import type { Place, PlacePhoto, Review, Report } from "../types";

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

export function getPlacePhotos(
  reviews: Review[],
  placeId: string,
  reports: Report[] = [],
): string[] {
  const contributions = [...reviews, ...reports]
    .filter((contribution) => contribution.placeId === placeId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  return [...new Set(contributions.flatMap((item) => item.photos).filter(Boolean))];
}

export function getPlaceImageSources(place: Place, photos: string[] = []): string[] {
  return [...new Set([...photos, place.image].filter(Boolean))];
}

export function getPlaceGalleryPhotos(
  place: Place,
  reviews: Review[],
  reports: Report[] = [],
): PlacePhoto[] {
  const photos: PlacePhoto[] = [
    { src: place.image, source: "place", imagePosition: place.imagePosition },
    ...getPlacePhotos(reviews, place.id, reports).map((src): PlacePhoto => ({
      src,
      source: "community",
    })),
    ...(place.communityPhotos ?? []).map((src): PlacePhoto => ({
      src,
      source: "sample-community",
    })),
  ];
  const seen = new Set<string>();

  return photos.filter(({ src }) => {
    if (!src || seen.has(src)) return false;
    seen.add(src);
    return true;
  });
}
