import { ArrowRight, Search } from "lucide-react";

import Button from "./Button";

interface SearchBarProps {
  placeholder?: string;
  onClick: () => void;
}

export default function SearchBar({
  placeholder = "Find a place",
  onClick,
}: SearchBarProps) {
  return (
    <Button fullWidth onClick={onClick}>
      <Search size={20} className="shrink-0" />

      <span className="flex-1 text-left">{placeholder}</span>

      <ArrowRight size={20} className="shrink-0" />
    </Button>
  );
}
