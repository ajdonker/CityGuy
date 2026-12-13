import { useState } from "react";
import { useApp } from "../hooks/useApp";

import { getPlaceRating } from "../services/placeService";

import { SlidersHorizontal, SearchX, Map } from "lucide-react";

import { useNavigate, useSearchParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";
import Header from "../components/Header";
import Button from "../components/Button";
import PlaceCard from "../components/PlaceCard";
import FeatureChip from "../components/FeatureChip";
import MapView from "../components/MapView";
import SortDropdown from "../components/SortDropdown";
import type { SortOption } from "../components/SortDropdown";

import { featureLabels } from "../data/mockData";
import { searchPlaces } from "../services/recommendation";

import type { PlaceCategory, PlaceFeature } from "../types";

export default function ResultsPage() {
  const navigate = useNavigate();

  const { data } = useApp();

  const [params] = useSearchParams();

  const [sort, setSort] = useState<SortOption>("recommended");

  const [showMap, setShowMap] = useState(false);

  const category = params.get("category") as PlaceCategory | null;

  const query = params.get("query") ?? "";

  const selectedFeatures = (
    Object.keys(featureLabels) as PlaceFeature[]
  ).filter((feature) => params.getAll("feature").includes(feature));

  const results = searchPlaces({
    query,
    category: category ?? undefined,
    features: selectedFeatures,
  });

  const sortedResults = [...results];

  if (sort === "distance") {
    sortedResults.sort((a, b) => a.distance - b.distance);
  }

  if (sort === "rating") {
    sortedResults.sort(
      (a, b) =>
        getPlaceRating(b, data.reviews) -
        getPlaceRating(a, data.reviews),
    );
  }

  return (
    <MobileLayout>
      <Header title="Results" showBack showProfile={false} />

      <div className="page-content">

        {/* Search summary */}
        <section className="content-section">
          <div className="space-y-1">
            <h2
              aria-live="polite"
              className="text-xl font-semibold text-text-main"
            >
              {results.length} places found
            </h2>

            <p className="text-sm leading-relaxed text-muted">
              Discover places that match your needs.
            </p>
          </div>

          {selectedFeatures.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedFeatures.map((feature) => (
                <FeatureChip
                  key={feature}
                  label={featureLabels[feature]}
                />
              ))}
            </div>
          )}
        </section>

        {/* Search controls */}
        <section className="section-divider space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={() =>
                navigate(`/needs?${params.toString()}`)
              }
            >
              <SlidersHorizontal size={18} />
              Edit needs
            </Button>

            <Button
              variant="outline"
              aria-pressed={showMap}
              onClick={() =>
                setShowMap((previous) => !previous)
              }
            >
              <Map size={18} />
              {showMap ? "Hide map" : "Show map"}
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="sort-results"
              className="form-label"
            >
              Sort by
            </label>

            <SortDropdown
              value={sort}
              onChange={setSort}
            />
          </div>
        </section>

        {/* Search results */}
        <section
          aria-label="Search results"
          className="section-divider space-y-3"
        >
          {showMap && (
            <MapView
              height="300px"
              places={sortedResults}
              onPlaceSelect={(place) =>
                navigate(`/places/${place.id}`)
              }
            />
          )}

          {sortedResults.length > 0 ? (
            <div className="space-y-3">
              {sortedResults.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  selectedFeatures={selectedFeatures}
                  onClick={() =>
                    navigate(`/places/${place.id}`)
                  }
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center px-3 py-6 text-center">
              <SearchX
                size={32}
                className="mb-3 text-muted"
                aria-hidden="true"
              />

              <h3 className="section-heading">
                No matching places
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                Try changing your search or preferences.
              </p>

              <Button
                className="mt-6"
                onClick={() => navigate("/find")}
              >
                Start a new search
              </Button>
            </div>
          )}
        </section>

      </div>
    </MobileLayout>
  );
}