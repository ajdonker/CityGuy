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
    ? "border-primary bg-primary-soft text-primary"
    : "border-border bg-surface text-text-main hover:bg-background";

  if (!onClick) {
    return (
      <span
        className="inline-flex max-w-full rounded border border-border bg-background
        px-2 py-1 text-xs text-muted"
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
        rounded-lg border px-3 py-2
        text-sm font-medium transition-colors
        ${styles}
      `}
    >
      {selected ? <Check size={16} /> : <Plus size={16} />}

      {label}
    </button>
  );
}
