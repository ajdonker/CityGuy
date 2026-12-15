import { Sparkles, ArrowRight, Compass, CircleHelp } from "lucide-react";

import { useNavigate } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";
import Button from "../components/Button";

import type { PlaceCategory } from "../types";

const categories: PlaceCategory[] = ["park", "cafe", "facility", "activity"];

export default function HomePage() {
  const navigate = useNavigate();

  function handleCategoryClick(category: PlaceCategory) {
    navigate(`/find?category=${category}`);
  }

  return (
    <MobileLayout>
      <Header />

      <div>
        {/* Place discovery section */}
        <section className="border-b border-border bg-background px-5 pt-6 pb-5">
          <div className="mb-2 flex items-center gap-2">
            <Compass size={20} className="shrink-0 text-primary" aria-hidden="true" />

            <h2 className="text-xl font-semibold text-text-main">Discover your city</h2>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-muted">
            Find places that match your needs and discover useful spaces around
            you.
          </p>

          <SearchBar onClick={() => navigate("/find")} />
        </section>

        {/* AI Assistant section */}
        <section className="border-b border-border bg-background px-5 py-5">
          <div className="mb-2 flex items-center gap-2">
            <CircleHelp size={20} className="shrink-0 text-cyan-700" aria-hidden="true" />

            <h2 className="text-xl font-semibold text-text-main">Not sure where to go?</h2>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-muted">
            Tell City Guy what you need and get personalized place
            recommendations.
          </p>

          <Button
            fullWidth
            className="bg-cyan-700! hover:bg-cyan-800!"
            onClick={() => navigate("/ai")}
          >
            <Sparkles size={20} className="shrink-0" />

            <span className="flex-1 text-left">Ask AI Assistant</span>

            <ArrowRight size={20} className="shrink-0" />
          </Button>
        </section>

        {/* Categories section */}
        <section className="px-5 py-5">
          <h2 className="mb-3 text-base font-semibold">Explore categories</h2>

          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => (
              <CategoryCard
                key={category}
                category={category}
                onClick={() => handleCategoryClick(category)}
              />
            ))}
          </div>
        </section>
      </div>
    </MobileLayout>
  );
}
