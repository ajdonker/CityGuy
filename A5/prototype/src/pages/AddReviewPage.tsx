import { useRef, useState } from "react";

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

  const [processingPhotos, setProcessingPhotos] = useState(false);

  const [validationAttempted, setValidationAttempted] = useState(false);

  const ratingRef = useRef<HTMLDivElement>(null);
  const commentRef = useRef<HTMLTextAreaElement>(null);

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

  const ratingError = rating < 1 || rating > 5 ? "Choose a star rating." : "";
  const commentError = comment.trim().length < 10
    ? "Write at least 10 characters about your experience."
    : comment.trim().length > 500
      ? "Keep your review within 500 characters."
      : "";

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (submitting || processingPhotos || !place) {
      return;
    }

    setValidationAttempted(true);

    if (!valid) {
      if (ratingError) {
        ratingRef.current?.querySelector("button")?.focus();
      } else {
        commentRef.current?.focus();
      }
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

      <form noValidate onSubmit={handleSubmit} className="space-y-6 p-5">
        <section
          className="flex items-center
        gap-3 border-b border-border pb-5"
        >
          <PlaceImage place={place} className="size-16 shrink-0 rounded-lg" />

          <div className="min-w-0">
            <p className="text-xs text-muted">Reviewing</p>

            <h2 className="break-words font-semibold">{place.name}</h2>
          </div>
        </section>

        <section className="space-y-3 text-center">
          <h3 className="font-semibold">How was your experience?</h3>

          <div
            ref={ratingRef}
            className="flex justify-center"
            aria-describedby={validationAttempted && ratingError ? "review-rating-error" : undefined}
          >
            <StarRating
              rating={rating}
              onChange={setRating}
              size={30}
              showValue={false}
            />
          </div>

          {validationAttempted && ratingError && (
            <p id="review-rating-error" role="alert" className="text-sm text-danger">
              {ratingError}
            </p>
          )}

          <p aria-live="polite" className="text-sm font-medium text-primary">
            {ratingLabels[rating]}
          </p>
        </section>

        <section className="space-y-2">
          <label htmlFor="review-comment" className="text-sm font-medium">
            Your review
          </label>

          <textarea
            id="review-comment"
            ref={commentRef}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Tell us about your experience..."
            rows={5}
            minLength={10}
            maxLength={500}
            required
            aria-invalid={validationAttempted && Boolean(commentError)}
            aria-describedby={validationAttempted && commentError ? "review-comment-error" : undefined}
            className="w-full resize-none rounded-lg
            border border-border p-4 text-sm"
          />

          <div
            className="flex justify-between
          text-xs text-muted"
          >
            <span>{comment.length}/500</span>
          </div>

          {validationAttempted && commentError && (
            <p id="review-comment-error" role="alert" className="text-sm text-danger">
              {commentError}
            </p>
          )}
        </section>

        <PhotoUpload
          photos={photos}
          onChange={setPhotos}
          disabled={submitting}
          onProcessingChange={setProcessingPhotos}
        />

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <Button type="submit" fullWidth disabled={submitting || processingPhotos}>
          <Send size={18} />

          {submitting ? "Submitting..." : processingPhotos ? "Processing photos..." : "Submit Review"}
        </Button>
      </form>
    </MobileLayout>
  );
}
