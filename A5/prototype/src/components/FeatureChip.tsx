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
  const baseStyles =
    "inline-flex max-w-full items-center gap-1 rounded border px-2 py-1 text-xs font-medium leading-4";
  const selectedStyles = "border-primary bg-primary-soft text-primary";
  const styles = selected
    ? selectedStyles
    : "border-border bg-surface text-text-main hover:bg-background";

  if (!onClick) {
    return (
      <span className={`${baseStyles} ${selectedStyles}`}>
        <span className="min-w-0 break-words">{label}</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`${baseStyles} transition-colors ${styles}`}
    >
      {selected ? (
        <Check size={12} className="shrink-0" aria-hidden="true" />
      ) : (
        <Plus size={12} className="shrink-0" aria-hidden="true" />
      )}

      <span className="min-w-0 break-words">{label}</span>
    </button>
  );
}
