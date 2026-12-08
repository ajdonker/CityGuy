import { useState } from "react";

import type { FormEvent } from "react";

import { Send } from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";
import StarRating from "../components/StarRating";
import PhotoUpload from "../components/PhotoUpload";
import PlaceImage from "../components/PlaceImage";

import { useApp } from "../hooks/useApp";

import { getPlaceById } from "../services/placeService";

const ratingLabels = [
  "Select a rating",
  "Very poor",
  "Poor",
  "Average",
  "Good",
  "Excellent",
];

export default function AddReviewPage() {
  const navigate = useNavigate();

  const { placeId } = useParams();

  const { addReview } = useApp();

  const [rating, setRating] = useState(0);

  const [comment, setComment] = useState("");

  const [photos, setPhotos] = useState<string[]>([]);

  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");

  const place = getPlaceById(placeId);

  if (!place) {
    return (
      <MobileLayout showNavigation={false}>
        <Header title="Add Review" showBack showProfile={false} />

        <div className="space-y-4 p-5">
          <p>Place not found.</p>

          <Button fullWidth onClick={() => navigate("/contribute")}>
            Choose another place
          </Button>
        </div>
      </MobileLayout>
    );
  }

  const valid =
    rating >= 1 &&
    rating <= 5 &&
    comment.trim().length >= 10 &&
    comment.trim().length <= 500;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!valid || submitting || !place) {
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const review = addReview({
        placeId: place.id,
        rating,
        comment: comment.trim(),
        photos,
      });

      navigate(`/success/review/${review.id}`, { replace: true });
    } catch {
      setError(
        "Unable to save your review. Try removing some photos and submitting again.",
      );

      setSubmitting(false);
    }
  }

  return (
    <MobileLayout showNavigation={false}>
      <Header title="Add Review" showBack showProfile={false} />

      <form onSubmit={handleSubmit} className="space-y-6 p-5">
        <section
          className="flex items-center
        gap-4 rounded-2xl bg-background p-4"
        >
          <PlaceImage place={place} className="size-16 shrink-0 rounded-xl" />

          <div>
            <p className="text-xs text-muted">Reviewing</p>

            <h2 className="font-bold">{place.name}</h2>
          </div>
        </section>

        <section className="space-y-3 text-center">
          <h3 className="font-semibold">How was your experience?</h3>

          <div className="flex justify-center">
            <StarRating
              rating={rating}
              onChange={setRating}
              size={30}
              showValue={false}
            />
          </div>

          <p aria-live="polite" className="text-sm font-medium text-primary">
            {ratingLabels[rating]}
          </p>
        </section>

        <section className="space-y-2">
          <label htmlFor="review-comment" className="font-semibold">
            Your review
          </label>

          <textarea
            id="review-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Tell us about your experience..."
            rows={5}
            minLength={10}
            maxLength={500}
            required
            className="w-full resize-none rounded-xl
            border border-border p-4 text-sm"
          />

          <div
            className="flex justify-between
          text-xs text-muted"
          >
            <span>Minimum 10 characters</span>

            <span>{comment.length}/500</span>
          </div>
        </section>

        <PhotoUpload
          photos={photos}
          onChange={setPhotos}
          disabled={submitting}
        />

        <div
          className="rounded-xl bg-gray-50
        p-4 text-xs leading-relaxed text-muted"
        >
          Your review will be visible in the prototype's community reviews.
        </div>

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <Button type="submit" fullWidth disabled={!valid || submitting}>
          <Send size={18} />

          {submitting ? "Submitting..." : "Submit Review"}
        </Button>
      </form>
    </MobileLayout>
  );
}
