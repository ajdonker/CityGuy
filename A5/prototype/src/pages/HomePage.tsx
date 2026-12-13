import { Sparkles, ArrowRight, Compass } from "lucide-react";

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

      <div className="space-y-7 px-5 py-6">
        {/* Place discovery section */}
        <section className="rounded-2xl border border-green-100 bg-background p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-primary">
              <Compass size={24} aria-hidden="true" />
            </div>

            <h2 className="font-semibold text-text-main">Discover your city</h2>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-muted">
            Find places that match your needs and discover useful spaces around
            you.
          </p>

          <SearchBar onClick={() => navigate("/find")} />
        </section>

        {/* Categories section */}
        <section>
          <h2 className="mb-4 text-lg font-semibold">Explore categories</h2>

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

        {/* AI Assistant section */}
        <section className="rounded-2xl border border-green-100 bg-background p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-primary">
              <Sparkles size={24} />
            </div>

            <h2 className="font-semibold">Not sure where to go?</h2>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-muted">
            Tell City Guy what you need and get personalized place
            recommendations.
          </p>

          <Button fullWidth onClick={() => navigate("/ai")} className="min-h-14">
            <Sparkles size={21} className="shrink-0" />

            <span className="flex-1 text-left">Ask AI Assistant</span>

            <ArrowRight size={20} className="shrink-0" />
          </Button>
        </section>
      </div>
    </MobileLayout>
  );
}
