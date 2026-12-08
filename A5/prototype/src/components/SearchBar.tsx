import { Search, SlidersHorizontal } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  onClick: () => void;
}

export default function SearchBar({
  placeholder = "Find a place...",
  onClick,
}: SearchBarProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        flex
        min-h-14
        w-full
        items-center
        gap-3
        rounded-xl
        border
        border-border
        bg-gray-50
        px-4
        text-left
        transition-colors
        hover:border-primary
      "
    >
      <Search size={21} className="shrink-0 text-muted" />

      <span className="flex-1 text-sm text-muted">{placeholder}</span>

      <SlidersHorizontal size={20} className="text-primary" />
    </button>
  );
}
