import { CheckCircle2, MapPin, MapPinOff, Star } from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";
import PlaceImage from "../components/PlaceImage";

import { getPlaceById } from "../services/placeService";

export default function ArrivalPage() {
  const navigate = useNavigate();

  const { placeId } = useParams();

  const place = getPlaceById(placeId);

  if (!place) {
    return (
      <MobileLayout showNavigation={true}>
        <Header title="Destination not found" showBack showProfile={false} />

        <section
          role="status"
          aria-labelledby="destination-not-found-title"
          className="flex min-h-[50dvh] flex-col items-center
          justify-center px-6 py-10 text-center"
        >
          <div className="mb-5 flex size-24 shrink-0 items-center justify-center rounded-full bg-gray-100">
            <MapPinOff size={48} className="text-muted" aria-hidden="true" />
          </div>

          <h2 id="destination-not-found-title" className="text-xl font-semibold text-text-main">
            Destination not found
          </h2>

          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            We couldn't find details for this destination. Please choose another
            place to continue exploring.
          </p>
        </section>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout showNavigation={true}>
      <Header title="Arrival" showBack showProfile={false} />

      <div className="space-y-6 p-5">
        <section
          className="flex flex-col
        items-center pt-6 text-center"
        >
          <div
            className="mb-5 flex size-24
          items-center justify-center
          rounded-full bg-green-100"
          >
            <CheckCircle2 size={58} className="text-primary" />
          </div>

          <h2
            className="text-3xl font-bold
          text-primary"
          >
            You've arrived!
          </h2>

          <p className="mt-3 text-sm text-muted">
            Welcome to your destination.
          </p>
        </section>

        <section
          className="overflow-hidden
        rounded-2xl border border-border"
        >
          <PlaceImage place={place} className="h-52 w-full" />

          <div className="p-5">
            <h3 className="text-xl font-bold">{place.name}</h3>

            <div
              className="mt-2 flex items-center
            gap-2 text-sm text-muted"
            >
              <MapPin size={17} />

              {place.address}
            </div>
          </div>
        </section>

        <section
          className="rounded-2xl
        bg-background p-5 text-center"
        >
          <h3 className="font-semibold">How was your experience?</h3>

          <p className="mt-2 text-sm text-muted">
            Help other people discover this place by sharing your experience.
          </p>
        </section>

        <section className="space-y-3">
          <Button
            fullWidth
            variant="outline"
            onClick={() => navigate(`/review/${place.id}`)}
          >
            <Star size={20} />
            Add Review
          </Button>
        </section>
      </div>
    </MobileLayout>
  );
}
