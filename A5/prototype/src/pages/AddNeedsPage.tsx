import { useState } from "react";

import { Sparkles, Search } from "lucide-react";

import { useNavigate, useSearchParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";
import Header from "../components/Header";
import Button from "../components/Button";
import FeatureChip from "../components/FeatureChip";

import { featureLabels } from "../data/mockData";
import { extractFeatures } from "../services/recommendation";

import type { PlaceFeature } from "../types";

const availableFeatures = Object.keys(featureLabels) as PlaceFeature[];

export default function AddNeedsPage() {
  const navigate = useNavigate();

  const [params] = useSearchParams();

  const [description, setDescription] = useState(
    params.get("description") ?? "",
  );

  const [selected, setSelected] = useState<PlaceFeature[]>(
    availableFeatures.filter((feature) =>
      params.getAll("feature").includes(feature),
    ),
  );

  const [feedback, setFeedback] = useState("");

  function toggleFeature(feature: PlaceFeature) {
    setSelected((previous) =>
      previous.includes(feature)
        ? previous.filter((item) => item !== feature)
        : [...previous, feature],
    );
  }

  function analyzeNeeds() {
    const detected = extractFeatures(description);

    setSelected((previous) => [...new Set([...previous, ...detected])]);

    setFeedback(
      detected.length > 0
        ? `${detected.length} needs detected.`
        : "No supported needs detected. Please select them manually.",
    );
  }

  function handleSearch() {
    const nextParams = new URLSearchParams(params);

    nextParams.delete("feature");

    selected.forEach((feature) => nextParams.append("feature", feature));

    nextParams.set("description", description);

    navigate(`/results?${nextParams.toString()}`);
  }

  return (
    <MobileLayout>
      <Header title="Add your needs" showBack showProfile={false} />

      <div className="space-y-6 p-5">
        <section>
          <h2 className="text-xl font-bold">What are you looking for?</h2>

          <p className="mt-2 text-sm text-muted">
            Tell us what makes a place suitable for you.
          </p>
        </section>

        <section className="space-y-3">
          <label htmlFor="needs-description" className="text-sm font-semibold">
            Describe your needs
          </label>

          <textarea
            id="needs-description"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setFeedback("");
            }}
            placeholder="I want a quiet place with benches and drinking water..."
            rows={5}
            className="w-full resize-none rounded-xl
            border border-border p-4 text-sm"
          />

          <Button
            fullWidth
            variant="secondary"
            disabled={!description.trim()}
            onClick={analyzeNeeds}
          >
            <Sparkles size={18} />
            Analyze my needs
          </Button>

          {feedback && (
            <p role="status" className="text-sm text-primary">
              {feedback}
            </p>
          )}
        </section>

        <section>
          <h3 className="mb-3 font-semibold">Select your preferences</h3>

          <div className="flex flex-wrap gap-2">
            {availableFeatures.map((feature) => (
              <FeatureChip
                key={feature}
                label={featureLabels[feature]}
                selected={selected.includes(feature)}
                onClick={() => toggleFeature(feature)}
              />
            ))}
          </div>
        </section>

        <section
          className="rounded-xl
        bg-background p-4"
        >
          <p className="text-sm font-medium text-primary">
            {selected.length} needs selected
          </p>

          <p className="mt-1 text-xs text-muted">
            Places will be ranked according to your selected preferences.
          </p>
        </section>

        <Button fullWidth onClick={handleSearch}>
          <Search size={20} />
          Find matching places
        </Button>
      </div>
    </MobileLayout>
  );
}
