import { useRef, useState } from "react";

import type { FormEvent } from "react";

import { MapPin, CheckCircle2, Flag } from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";
import PhotoUpload from "../components/PhotoUpload";
import PlaceImage from "../components/PlaceImage";
import MapView from "../components/MapView";

import { useApp } from "../hooks/useApp";

import { getPlaceById } from "../services/placeService";

export default function AddReportPage() {
  const navigate = useNavigate();

  const { placeId } = useParams();

  const { addReport } = useApp();

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [photos, setPhotos] = useState<string[]>([]);

  const [locationConfirmed, setLocationConfirmed] = useState(false);

  const [showMap, setShowMap] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [processingPhotos, setProcessingPhotos] = useState(false);

  const [validationAttempted, setValidationAttempted] = useState(false);

  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const locationRef = useRef<HTMLInputElement>(null);

  const [error, setError] = useState("");

  const place = getPlaceById(placeId);

  if (!place) {
    return (
      <MobileLayout showNavigation={false}>
        <Header title="Report a Problem" showBack showProfile={false} />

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
    title.trim().length >= 3 &&
    title.trim().length <= 80 &&
    description.trim().length >= 10 &&
    description.trim().length <= 1000 &&
    locationConfirmed;

  const titleError = title.trim().length < 3
    ? "Enter a problem title of at least 3 characters."
    : title.trim().length > 80
      ? "Keep the title within 80 characters."
      : "";
  const descriptionError = description.trim().length < 10
    ? "Describe the problem in at least 10 characters."
    : description.trim().length > 1000
      ? "Keep the description within 1,000 characters."
      : "";

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (submitting || processingPhotos || !place) {
      return;
    }

    setValidationAttempted(true);

    if (!valid) {
      if (titleError) titleRef.current?.focus();
      else if (descriptionError) descriptionRef.current?.focus();
      else locationRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const report = addReport({
        placeId: place.id,
        title: title.trim(),
        description: description.trim(),
        photos,
        location: {
          lat: place.location.lat,
          lng: place.location.lng,
        },
      });

      navigate(`/success/report/${report.id}`, { replace: true });
    } catch {
      setError(
        "Unable to save your report. Try removing some photos and submitting again.",
      );

      setSubmitting(false);
    }
  }

  return (
    <MobileLayout showNavigation={false}>
      <Header title="Report a Problem" showBack showProfile={false} />

      <form noValidate onSubmit={handleSubmit} className="space-y-6 p-5">
        <section
          className="flex items-center
          gap-3 border-b border-border pb-6"
        >
          <PlaceImage place={place} className="size-16 shrink-0 rounded-lg" />

          <div className="min-w-0">
            <p className="text-xs text-muted">Reporting at</p>

            <h2 className="break-words font-semibold">{place.name}</h2>
          </div>
        </section>

      <section className="space-y-3">
        <label
          htmlFor="report-title"
          className="block text-sm font-medium text-text-main"
        >
          Problem title
        </label>

        <div className="space-y-1">
          <input
            id="report-title"
            ref={titleRef}
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Broken bench"
            minLength={3}
            maxLength={80}
            required
            aria-invalid={validationAttempted && Boolean(titleError)}
            aria-describedby={
              validationAttempted && titleError
                ? "report-title-error"
                : undefined
            }
            className="block min-h-12 w-full rounded-lg
            border border-border px-4 text-sm"
          />

          <p className="text-right text-xs text-muted">
            {title.length}/80
          </p>

          {validationAttempted && titleError && (
            <p
              id="report-title-error"
              role="alert"
              className="text-sm text-danger"
            >
              {titleError}
            </p>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <label
          htmlFor="report-description"
          className="block text-sm font-medium text-text-main"
        >
          Describe the problem
        </label>

        <div className="space-y-1">
          <textarea
            id="report-description"
            ref={descriptionRef}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe what is damaged or missing..."
            rows={5}
            minLength={10}
            maxLength={1000}
            required
            aria-invalid={
              validationAttempted && Boolean(descriptionError)
            }
            aria-describedby={
              validationAttempted && descriptionError
                ? "report-description-error"
                : undefined
            }
            className="block w-full resize-none rounded-lg
            border border-border p-4 text-sm"
          />

          <p className="text-right text-xs text-muted">
            {description.length}/1000
          </p>

          {validationAttempted && descriptionError && (
            <p
              id="report-description-error"
              role="alert"
              className="text-sm text-danger"
            >
              {descriptionError}
            </p>
          )}
        </div>
      </section>

        <PhotoUpload
          photos={photos}
          onChange={setPhotos}
          disabled={submitting}
          onProcessingChange={setProcessingPhotos}
        />

        <section className="space-y-4 border-t border-border pt-6">
          <h3 className="font-semibold">Problem location</h3>

          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <MapPin size={20} className="shrink-0 text-muted" />

              <div className="flex-1">
                <p className="text-sm font-semibold">{place.name}</p>

                <p className="mt-1 text-xs text-muted">{place.address}</p>
              </div>

              {locationConfirmed && (
                <CheckCircle2 size={20} className="shrink-0 text-success" />
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowMap((previous) => !previous)}
              className="min-h-11
              text-sm font-medium text-primary"
            >
              {showMap ? "Hide map" : "View on map"}
            </button>
          </div>

          {showMap && <MapView places={[place]} height="240px" />}

          <label
            className="flex min-h-12
          items-start gap-3 py-3"
          >
            <input
              type="checkbox"
              ref={locationRef}
              checked={locationConfirmed}
              onChange={(event) => setLocationConfirmed(event.target.checked)}
              className="mt-0.5 size-5 shrink-0 accent-primary"
              aria-invalid={validationAttempted && !locationConfirmed}
              aria-describedby={validationAttempted && !locationConfirmed ? "report-location-error" : undefined}
            />

            <span className="text-sm">
              I confirm that the problem is located at this place.
            </span>
          </label>

          {validationAttempted && !locationConfirmed && (
            <p id="report-location-error" role="alert" className="text-sm text-danger">
              Confirm the problem location before submitting.
            </p>
          )}
        </section>

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <Button type="submit" fullWidth disabled={submitting || processingPhotos}>
          <Flag size={18} />

          {submitting ? "Submitting..." : processingPhotos ? "Processing photos..." : "Submit Report"}
        </Button>
      </form>
    </MobileLayout>
  );
}
