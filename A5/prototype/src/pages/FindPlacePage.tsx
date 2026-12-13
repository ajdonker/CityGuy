import { useState } from "react";

import { Search, SlidersHorizontal, List } from "lucide-react";

import { useNavigate, useSearchParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";
import Header from "../components/Header";
import Button from "../components/Button";
import MapView from "../components/MapView";

import { searchPlaces } from "../services/recommendation";

import type { PlaceCategory } from "../types";

export default function FindPlacePage() {
  const navigate = useNavigate();

  const [params] = useSearchParams();

  const category = params.get("category") as PlaceCategory | null;

  const [query, setQuery] = useState(params.get("query") ?? "");

  const results = searchPlaces({
    query,
    category: category ?? undefined,
  });

  function buildSearchUrl(path: string) {
    const nextParams = new URLSearchParams(params);

    if (query.trim()) {
      nextParams.set("query", query.trim());
    } else {
      nextParams.delete("query");
    }

    return `${path}?${nextParams.toString()}`;
  }

  return (
    <MobileLayout>
      <Header title="Find a place" showBack showProfile={false} />

      <div className="space-y-4 p-5">
        <div
          className="search-field flex min-h-12 items-center
        gap-3 rounded-lg border border-border bg-background px-4 transition-colors"
        >
          <Search size={20} className="text-muted" />

          <input
            type="search"
            aria-label="Search places"
            placeholder="Search for a place..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent
            text-sm outline-none"
          />
        </div>

        {category && (
          <div
            className="flex items-center
          justify-between"
          >
            <span
              className="rounded border border-border bg-background
            px-2.5 py-1.5 text-sm capitalize text-text-main"
            >
              {category}
            </span>

            <button
              type="button"
              className="text-sm text-primary"
              onClick={() => {
                const nextParams = new URLSearchParams(params);

                nextParams.delete("category");

                navigate(`/find?${nextParams.toString()}`, { replace: true });
              }}
            >
              Clear category
            </button>
          </div>
        )}

        <MapView
          places={results}
          onPlaceSelect={(place) => navigate(`/places/${place.id}`)}
        />

        <p aria-live="polite" className="text-sm text-muted">
          {results.length} places found nearby
        </p>

        <Button fullWidth onClick={() => navigate(buildSearchUrl("/needs"))}>
          <SlidersHorizontal size={20} />
          Add your needs
        </Button>

        <Button
          fullWidth
          variant="outline"
          onClick={() => navigate(buildSearchUrl("/results"))}
        >
          <List size={20} />
          View results
        </Button>
      </div>
    </MobileLayout>
  );
}
