import { useState } from "react";

import type { FormEvent } from "react";

import { MapPin, CheckCircle2, Flag, Info } from "lucide-react";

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

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!valid || submitting || !place) {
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

      <form onSubmit={handleSubmit} className="space-y-6 p-5">
        <section
          className="flex items-center
        gap-4 rounded-2xl bg-background p-4"
        >
          <PlaceImage place={place} className="size-16 shrink-0 rounded-xl" />

          <div>
            <p className="text-xs text-muted">Reporting at</p>

            <h2 className="font-bold">{place.name}</h2>
          </div>
        </section>

        <section className="space-y-2">
          <label htmlFor="report-title" className="font-semibold">
            Problem title
          </label>

          <input
            id="report-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Broken bench"
            minLength={3}
            maxLength={80}
            required
            className="min-h-12 w-full rounded-xl
            border border-border px-4 text-sm"
          />

          <p className="text-right text-xs text-muted">{title.length}/80</p>
        </section>

        <section className="space-y-2">
          <label htmlFor="report-description" className="font-semibold">
            Describe the problem
          </label>

          <textarea
            id="report-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe what is damaged or missing..."
            rows={5}
            minLength={10}
            maxLength={1000}
            required
            className="w-full resize-none rounded-xl
            border border-border p-4 text-sm"
          />

          <div
            className="flex justify-between
          text-xs text-muted"
          >
            <span>Minimum 10 characters</span>

            <span>{description.length}/1000</span>
          </div>
        </section>

        <PhotoUpload
          photos={photos}
          onChange={setPhotos}
          disabled={submitting}
        />

        <section className="space-y-3">
          <h3 className="font-semibold">Problem location</h3>

          <div
            className="rounded-xl
          border border-border p-4"
          >
            <div className="flex items-center gap-3">
              <MapPin size={24} className="shrink-0 text-primary" />

              <div className="flex-1">
                <p className="text-sm font-semibold">{place.name}</p>

                <p className="mt-1 text-xs text-muted">{place.address}</p>
              </div>

              {locationConfirmed && (
                <CheckCircle2 size={22} className="text-primary" />
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowMap((previous) => !previous)}
              className="mt-3 min-h-11
              text-sm font-medium text-primary"
            >
              {showMap ? "Hide map" : "View on map"}
            </button>
          </div>

          {showMap && <MapView places={[place]} height="240px" />}

          <label
            className="flex min-h-12
          items-center gap-3 rounded-xl
          bg-background p-3"
          >
            <input
              type="checkbox"
              checked={locationConfirmed}
              onChange={(event) => setLocationConfirmed(event.target.checked)}
              className="size-5 accent-primary"
            />

            <span className="text-sm">
              I confirm that the problem is located at this place.
            </span>
          </label>
        </section>

        <div
          className="flex items-start gap-2
        rounded-xl bg-blue-50 p-4 text-blue-800"
        >
          <Info size={18} className="shrink-0" />

          <p className="text-xs leading-relaxed">
            This report will be saved locally for the City Guy prototype. It
            will not be sent to a real city authority.
          </p>
        </div>

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <Button type="submit" fullWidth disabled={!valid || submitting}>
          <Flag size={18} />

          {submitting ? "Submitting..." : "Submit Report"}
        </Button>
      </form>
    </MobileLayout>
  );
}
