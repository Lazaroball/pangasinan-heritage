"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/atoms/Icon";

interface SearchFormProps {
  /** Called with the trimmed query. If omitted, the form opens the Heritage Sites page with ?q=. */
  onSearch?: (query: string) => void;
  initialQuery?: string;
  placeholder?: string;
  className?: string;
}

export function SearchForm({
  onSearch,
  initialQuery = "",
  placeholder = "Search heritage sites, towns…",
  className,
}: SearchFormProps) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();
  // Unique id per instance: the header and the Heritage Sites page can both show a
  // search box, and duplicate ids would break the <label> link (WCAG 1.3.1 / 4.1.1).
  const inputId = useId();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
    } else {
      router.push(trimmed ? `/heritage-sites/?q=${encodeURIComponent(trimmed)}` : "/heritage-sites/");
    }
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex items-center gap-2 bg-white border border-border rounded-full pl-4 pr-1 py-1 shadow-sm focus-within:ring-2 focus-within:ring-primary ${className ?? ""}`}
    >
      <Icon name="search" size={18} className="text-text-muted flex-shrink-0" />
      <label htmlFor={inputId} className="sr-only">
        Search Pangasinan heritage sites
      </label>
      <input
        id={inputId}
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          // Clearing the box resets the results right away.
          if (e.target.value === "" && onSearch) onSearch("");
        }}
        placeholder={placeholder}
        className="flex-1 min-w-0 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none focus-visible:outline-none min-h-[40px]"
      />
      <button
        type="submit"
        className="rounded-full bg-primary text-white text-sm font-medium px-4 py-2 min-h-[44px] min-w-[44px] hover:bg-primary-dark transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
      >
        Search
      </button>
    </form>
  );
}
