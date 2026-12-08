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
    style: "bg-green-100 text-green-800",
  },
  cafe: {
    label: "Café",
    icon: Coffee,
    style: "bg-amber-100 text-amber-800",
  },
  facility: {
    label: "Facilities",
    icon: Building2,
    style: "bg-blue-100 text-blue-800",
  },
  activity: {
    label: "Activities",
    icon: Bike,
    style: "bg-purple-100 text-purple-800",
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
        min-h-28
        flex-col
        items-center
        justify-center
        gap-3
        rounded-2xl
        p-4
        transition-transform
        active:scale-95
        ${config.style}
      `}
    >
      <Icon size={34} strokeWidth={1.8} />

      <span className="text-sm font-semibold">{config.label}</span>
    </button>
  );
}
