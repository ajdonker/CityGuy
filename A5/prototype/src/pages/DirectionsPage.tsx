import { useState } from "react";

import {
  CircleDot,
  MapPin,
  Footprints,
  Navigation,
  Flag,
  X,
  Info,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";
import RouteMap from "../components/RouteMap";

import { getPlaceById } from "../services/placeService";

export default function DirectionsPage() {
  const navigate = useNavigate();

  const { placeId } = useParams();

  const [navigating, setNavigating] = useState(false);

  const place = getPlaceById(placeId);

  if (!place) {
    return (
      <MobileLayout showNavigation={false}>
        <Header title="Directions" showBack showProfile={false} />

        <div className="space-y-4 p-5">
          <p>Destination not found.</p>

          <Button fullWidth onClick={() => navigate("/find")}>
            Find a place
          </Button>
        </div>
      </MobileLayout>
    );
  }

  const remainingDistance = navigating ? place.distance * 0.4 : place.distance;

  const remainingTime = navigating
    ? Math.max(1, Math.round(place.walkingTime * 0.4))
    : place.walkingTime;

  return (
    <MobileLayout showNavigation={false}>
      <Header
        title={navigating ? "Navigation" : "Directions"}
        showBack
        showProfile={false}
      />

      <div className="space-y-5 p-5">
        {/* Origin and destination */}
        <section
          className="space-y-3 rounded-2xl
        border border-border p-4"
        >
          <div className="flex items-center gap-3">
            <CircleDot size={22} className="shrink-0 text-blue-600" />

            <div className="flex-1">
              <p className="text-xs text-muted">From</p>

              <p className="text-sm font-semibold">Your location</p>
            </div>
          </div>

          <div
            className="ml-2.5 h-5
          border-l-2 border-dashed border-gray-300"
          />

          <div className="flex items-center gap-3">
            <MapPin size={22} className="shrink-0 text-primary" />

            <div className="flex-1">
              <p className="text-xs text-muted">To</p>

              <p className="text-sm font-semibold">{place.name}</p>
            </div>
          </div>
        </section>

        {/* Map */}
        <RouteMap place={place} navigating={navigating} height="340px" />

        {/* Travel information */}
        <section
          className="rounded-2xl
        bg-background p-5"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex size-12
            items-center justify-center
            rounded-xl bg-green-100 text-primary"
            >
              <Footprints size={26} />
            </div>

            <div className="flex-1">
              <p
                className="text-2xl font-bold
              text-primary"
              >
                {remainingTime} min
              </p>

              <p className="text-sm text-muted">
                {navigating
                  ? "Estimated time remaining"
                  : "Estimated walking time"}
              </p>
            </div>

            <p className="font-semibold">{remainingDistance.toFixed(1)} km</p>
          </div>
        </section>

        {/* Prototype notice */}
        <div
          className="flex items-start gap-2
        rounded-xl bg-blue-50 p-3 text-blue-800"
        >
          <Info size={18} className="mt-0.5 shrink-0" />

          <p className="text-xs leading-relaxed">
            This is a simulated route for the City Guy prototype. It is not
            intended for real-world navigation.
          </p>
        </div>

        {/* Navigation controls */}
        {!navigating ? (
          <Button fullWidth onClick={() => setNavigating(true)}>
            <Navigation size={20} />
            Go
          </Button>
        ) : (
          <section className="space-y-3">
            <div
              role="status"
              className="rounded-xl bg-green-100
              p-3 text-center text-sm
              font-medium text-primary"
            >
              Navigation simulation in progress
            </div>

            <Button
              fullWidth
              onClick={() =>
                navigate(`/arrival/${place.id}`, {
                  replace: true,
                })
              }
            >
              <Flag size={20} />
              I've arrived
            </Button>

            <Button
              fullWidth
              variant="outline"
              onClick={() => setNavigating(false)}
            >
              <X size={20} />
              Stop navigation
            </Button>
          </section>
        )}
      </div>
    </MobileLayout>
  );
}
