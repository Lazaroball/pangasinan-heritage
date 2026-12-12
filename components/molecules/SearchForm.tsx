"use client";

import { useState } from "react";
import { Icon } from "@/components/atoms/Icon";

interface SearchFormProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchForm({
  onSearch,
  placeholder = "Search heritage sites, beaches, towns…",
  className,
}: SearchFormProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch?.(query.trim());
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 shadow-sm ${className ?? ""}`}
    >
      <Icon name="search" size={18} className="text-text-muted flex-shrink-0" />
      <label htmlFor="site-search" className="sr-only">
        Search Pangasinan destinations
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="flex-1 min-w-0 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none min-h-[24px]"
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