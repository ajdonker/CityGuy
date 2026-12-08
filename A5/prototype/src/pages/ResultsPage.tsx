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

import { featureLabels } from "../data/mockData";
import { searchPlaces } from "../services/recommendation";

import type { PlaceCategory, PlaceFeature } from "../types";

type SortOption = "recommended" | "distance" | "rating";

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
        getPlaceRating(b, data.reviews) - getPlaceRating(a, data.reviews),
    );
  }

  return (
    <MobileLayout>
      <Header title="Results" showBack showProfile={false} />

      <div className="space-y-5 p-5">
        <section>
          <h2 aria-live="polite" className="text-xl font-bold">
            {results.length} places found
          </h2>

          <p className="mt-1 text-sm text-muted">
            Discover places that match your needs.
          </p>
        </section>

        {selectedFeatures.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selectedFeatures.map((feature) => (
              <FeatureChip key={feature} label={featureLabels[feature]} />
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(`/needs?${params.toString()}`)}
          >
            <SlidersHorizontal size={18} />
            Edit needs
          </Button>

          <Button
            variant="outline"
            aria-pressed={showMap}
            onClick={() => setShowMap((previous) => !previous)}
          >
            <Map size={18} />
            {showMap ? "Hide map" : "Show map"}
          </Button>
        </div>

        <div
          className="flex items-center
        justify-between gap-3"
        >
          <label htmlFor="sort-results" className="text-sm font-medium">
            Sort by
          </label>

          <select
            id="sort-results"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            className="min-h-11 rounded-lg
            border border-border bg-white
            px-3 text-sm"
          >
            <option value="recommended">Recommended</option>

            <option value="distance">Nearest</option>

            <option value="rating">Highest rated</option>
          </select>
        </div>

        {showMap && (
          <MapView
            height="300px"
            places={sortedResults}
            onPlaceSelect={(place) => navigate(`/places/${place.id}`)}
          />
        )}

        {sortedResults.length > 0 ? (
          <div className="space-y-3">
            {sortedResults.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                selectedFeatures={selectedFeatures}
                onClick={() => navigate(`/places/${place.id}`)}
              />
            ))}
          </div>
        ) : (
          <section
            className="flex flex-col
          items-center rounded-2xl bg-gray-50
          px-5 py-12 text-center"
          >
            <SearchX size={48} className="mb-4 text-muted" />

            <h3 className="font-bold">No matching places</h3>

            <p className="mt-2 text-sm text-muted">
              Try changing your search or preferences.
            </p>

            <Button className="mt-5" onClick={() => navigate("/find")}>
              Start a new search
            </Button>
          </section>
        )}
      </div>
    </MobileLayout>
  );
}
