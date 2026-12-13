import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

const options = [
  { value: "recommended", label: "Recommended" },
  { value: "distance", label: "Nearest" },
  { value: "rating", label: "Highest rated" },
] as const;

export type SortOption = (typeof options)[number]["value"];

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = options.findIndex((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (open) optionRefs.current[activeIndex]?.focus();
  }, [open, activeIndex]);

  function showOptions() {
    setActiveIndex(selectedIndex);
    setOpen(true);
  }

  function closeOptions() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + direction + options.length) % options.length);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeOptions();
    } else if (event.key === "Tab") {
      setOpen(false);
      triggerRef.current?.focus();
    }
  }

  return (
    <div ref={rootRef} className="relative z-10">
      <button
        ref={triggerRef}
        id="sort-results"
        type="button"
        aria-label={`Sort by: ${options[selectedIndex].label}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="sort-options"
        onClick={() => (open ? closeOptions() : showOptions())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            showOptions();
          }
        }}
        className="inline-flex min-h-11 min-w-44 items-center justify-between
        gap-3 rounded-lg border border-border bg-surface px-3 text-sm"
      >
        {options[selectedIndex].label}
        <ChevronDown size={18} aria-hidden="true" />
      </button>

      {open && (
        <div
          id="sort-options"
          role="listbox"
          aria-label="Sort places"
          onKeyDown={handleOptionKeyDown}
          className="absolute right-0 top-full z-20 mt-2 w-full min-w-44
          rounded-lg border border-border bg-surface p-1 shadow-lg"
        >
          {options.map((option, index) => (
            <button
              key={option.value}
              ref={(element) => { optionRefs.current[index] = element; }}
              type="button"
              role="option"
              aria-selected={value === option.value}
              tabIndex={activeIndex === index ? 0 : -1}
              onFocus={() => setActiveIndex(index)}
              onClick={() => {
                onChange(option.value);
                closeOptions();
              }}
              className="flex min-h-11 w-full items-center justify-between
              gap-3 rounded-md px-3 text-left text-sm hover:bg-background
              focus-visible:bg-background"
            >
              {option.label}
              {value === option.value && <Check size={17} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
