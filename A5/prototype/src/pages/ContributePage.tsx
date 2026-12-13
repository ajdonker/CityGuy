import { useState } from "react";

import {
  Search,
  MapPin,
  CheckCircle2,
  Star,
  Flag,
  ChevronRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";
import Header from "../components/Header";
import PlaceImage from "../components/PlaceImage";

import { places } from "../data/mockData";

export default function ContributePage() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");

  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

  const filteredPlaces = places.filter((place) =>
    place.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const selectedPlace = places.find((place) => place.id === selectedPlaceId);

  return (
    <MobileLayout>
      <Header title="Contribute" showProfile={false} />

      <div className="space-y-6 p-5">
        <section>
          <h2 className="text-xl font-semibold">Improve your city</h2>

          <p className="mt-2 text-sm text-muted">
            Share your experience or report a problem to help the community.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="font-semibold">1. Choose a place</h3>

          <div
            className="search-field flex min-h-12 items-center
          gap-3 rounded-lg border border-border bg-background px-4 transition-colors"
          >
            <Search size={20} className="text-muted" />

            <input
              type="search"
              aria-label="Search for a place"
              placeholder="Search for a place..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1
              bg-transparent text-sm outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Select a place"
            className="max-h-80 space-y-2
            overflow-y-auto"
          >
            {filteredPlaces.map((place) => {
              const selected = selectedPlaceId === place.id;

              return (
                <button
                  key={place.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedPlaceId(place.id)}
                  className={`
                    flex w-full items-center
                    gap-3 rounded-lg border
                    p-3 text-left
                    ${
                      selected
                        ? "border-primary bg-primary-soft"
                        : "border-border bg-surface hover:bg-background"
                    }
                  `}
                >
                  <PlaceImage
                    place={place}
                    className="size-14 shrink-0 rounded-lg"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{place.name}</p>

                    <div
                      className="mt-1 flex items-center
                    gap-1 text-xs text-muted"
                    >
                      <MapPin size={13} />
                      {place.distance} km away
                    </div>
                  </div>

                  {selected ? (
                    <CheckCircle2 size={22} className="shrink-0 text-primary" />
                  ) : (
                    <ChevronRight size={18} className="text-muted" />
                  )}
                </button>
              );
            })}

            {filteredPlaces.length === 0 && (
              <p
                className="py-5 text-center
              text-sm text-muted"
              >
                No places found.
              </p>
            )}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-semibold">2. Choose contribution type</h3>

          {selectedPlace ? (
            <p className="text-sm text-primary">
              Selected: {selectedPlace.name}
            </p>
          ) : (
            <p className="text-sm text-muted">Select a place to continue.</p>
          )}

          <button
            type="button"
            disabled={!selectedPlace}
            onClick={() => {
              if (selectedPlace) {
                navigate(`/review/${selectedPlace.id}`);
              }
            }}
            className="flex w-full items-center
            gap-3 border-b
            border-border py-4 text-left
            hover:bg-background disabled:cursor-not-allowed
            disabled:opacity-50"
          >
            <div
              className="flex size-10 shrink-0
            items-center justify-center text-warning"
            >
              <Star size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-semibold">Add Review</p>

              <p className="mt-1 text-xs text-muted">
                Share your experience with others.
              </p>
            </div>

            <ChevronRight size={20} />
          </button>

          <button
            type="button"
            disabled={!selectedPlace}
            onClick={() => {
              if (selectedPlace) {
                navigate(`/report/${selectedPlace.id}`);
              }
            }}
            className="flex w-full items-center
            gap-3 border-b
            border-border py-4 text-left
            hover:bg-background disabled:cursor-not-allowed
            disabled:opacity-50"
          >
            <div
              className="flex size-10 shrink-0
            items-center justify-center text-danger"
            >
              <Flag size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-semibold">Report a Problem</p>

              <p className="mt-1 text-xs text-muted">
                Report damaged or missing facilities.
              </p>
            </div>

            <ChevronRight size={20} />
          </button>
        </section>
      </div>
    </MobileLayout>
  );
}
