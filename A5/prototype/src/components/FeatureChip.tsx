import { Check, Plus } from "lucide-react";

interface FeatureChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}

export default function FeatureChip({
  label,
  selected = false,
  onClick,
}: FeatureChipProps) {
  const styles = selected
    ? "border-primary bg-green-100 text-primary"
    : "border-border bg-white text-muted";

  if (!onClick) {
    return (
      <span
        className="inline-flex rounded-full bg-green-50
        px-3 py-1.5 text-xs font-medium text-primary"
      >
        {label}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`
        inline-flex min-h-11 items-center gap-2
        rounded-full border px-4 py-2
        text-sm font-medium transition-colors
        ${styles}
      `}
    >
      {selected ? <Check size={16} /> : <Plus size={16} />}

      {label}
    </button>
  );
}
