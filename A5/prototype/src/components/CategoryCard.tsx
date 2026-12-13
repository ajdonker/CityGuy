import { Trees, Coffee, Building2, Bike } from "lucide-react";

import type { PlaceCategory } from "../types";

interface CategoryCardProps {
  category: PlaceCategory;
  onClick: () => void;
}

const categoryConfig = {
  park: {
    label: "Parks",
    icon: Trees,
    style: "text-success",
  },
  cafe: {
    label: "Café",
    icon: Coffee,
    style: "text-warning",
  },
  facility: {
    label: "Facilities",
    icon: Building2,
    style: "text-primary",
  },
  activity: {
    label: "Activities",
    icon: Bike,
    style: "text-lime-600",
  },
};

export default function CategoryCard({ category, onClick }: CategoryCardProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex
        min-h-24
        min-w-0
        flex-col
        items-center
        justify-center
        gap-2
        rounded-lg
        border border-border
        bg-surface
        p-4
        text-text-main
        transition-colors
        hover:bg-background
      `}
    >
      <Icon size={32} strokeWidth={1.8} className={`shrink-0 ${config.style}`} aria-hidden="true" />

      <span className="min-w-0 break-words text-center text-sm font-medium">{config.label}</span>
    </button>
  );
}
