import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

let server;
let getPlaceRating;
let places;
let initialReviews;

before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL("../", import.meta.url)),
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  });
  ({ getPlaceRating } = await server.ssrLoadModule("/src/services/placeService.ts"));
  ({ places, initialReviews } = await server.ssrLoadModule("/src/data/mockData.ts"));
});

after(async () => {
  await server?.close();
});

function review(placeId, rating, id = "test-review") {
  return {
    id,
    placeId,
    userId: "test-user",
    authorName: "Test user",
    rating,
    comment: "A test review.",
    photos: [],
    createdAt: "2026-01-01T00:00:00Z",
  };
}

test("places without reviews have zero ratings, not their demo ratings", () => {
  for (const place of places) {
    assert.equal(getPlaceRating({ ...place, rating: 5 }, []), 0);
  }
});

test("reviews of other places do not contribute to a place's rating", () => {
  assert.equal(getPlaceRating(places[0], [review(places[1].id, 5)]), 0);
});

test("one review supplies the entire rating", () => {
  assert.equal(getPlaceRating(places[0], [review(places[0].id, 3)]), 3);
});

test("matching reviews are averaged and rounded to one decimal", () => {
  const reviews = [
    review(places[0].id, 4, "first"),
    review(places[0].id, 4, "second"),
    review(places[0].id, 5, "third"),
    review(places[1].id, 1, "unrelated"),
  ];
  assert.equal(getPlaceRating(places[0], reviews), 4.3);
});

test("the seed data gives ratings only to places with actual reviews", () => {
  for (const place of places) {
    const reviews = initialReviews.filter((item) => item.placeId === place.id);
    assert.equal(getPlaceRating(place, initialReviews), reviews.length ? 4.5 : 0);
  }
});

test("adding reviews updates an unrated place and survives serialization", () => {
  const place = places[1];
  const reviews = initialReviews.map((item) => ({ ...item }));
  assert.equal(getPlaceRating(place, reviews), 0);
  reviews.push(review(place.id, 4, "first"));
  assert.equal(getPlaceRating(place, reviews), 4);
  reviews.push(review(place.id, 5, "second"));
  assert.equal(getPlaceRating(place, JSON.parse(JSON.stringify(reviews))), 4.5);
});

test("rating calculations do not mutate saved review data", () => {
  const reviews = initialReviews.map((item) => ({ ...item }));
  const original = JSON.parse(JSON.stringify(reviews));
  for (const place of places) getPlaceRating(place, reviews);
  assert.deepEqual(reviews, original);
});
