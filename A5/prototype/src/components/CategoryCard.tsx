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
    style: "text-muted",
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
        min-h-12
        min-w-0
        items-center
        gap-2.5
        rounded-lg
        border border-border
        bg-surface
        px-3 py-2.5
        text-text-main
        transition-colors
        hover:bg-background
      `}
    >
      <Icon size={20} strokeWidth={1.8} className={`shrink-0 ${config.style}`} />

      <span className="min-w-0 break-words text-left text-sm font-medium">{config.label}</span>
    </button>
  );
}
