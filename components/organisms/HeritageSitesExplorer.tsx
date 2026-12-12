"use client";

import { useEffect, useMemo, useState } from "react";
import { SearchForm } from "@/components/molecules/SearchForm";
import { CategoryFilter } from "@/components/molecules/CategoryFilter";
import { HeritageGrid } from "@/components/organisms/HeritageGrid";
import { Typography } from "@/components/atoms/Typography";
import type { HeritageSite } from "@/lib/heritage-sites-data";

interface HeritageSitesExplorerProps {
  sites: HeritageSite[];
}

const categoryOptions = [
  { value: "all", label: "All Sites" },
  { value: "nature", label: "Nature" },
  { value: "historical", label: "Historical" },
  { value: "relaxation", label: "Relaxation" },
  { value: "cultural", label: "Cultural" },
];

export function HeritageSitesExplorer({ sites }: HeritageSitesExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  // The page is static (SSG), so the ?q= from the header search is read in the
  // browser after load instead of on a server.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  const filteredSites = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sites.filter((site) => {
      const matchesCategory = category === "all" || site.category === category;
      const matchesQuery =
        q.length === 0 ||
        site.name.toLowerCase().includes(q) ||
        site.location.toLowerCase().includes(q) ||
        site.categoryLabel.toLowerCase().includes(q) ||
        site.category.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [sites, query, category]);

  return (
    <div>
      {/* Keeps the heading order h1 -> h2 -> h3 (card titles) for screen readers. */}
      <h2 className="sr-only">Search and filter heritage sites</h2>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <SearchForm onSearch={setQuery} initialQuery={query} className="md:max-w-sm w-full" />
        <CategoryFilter options={categoryOptions} activeValue={category} onChange={setCategory} />
      </div>

      <p className="text-sm text-text-secondary mb-6" role="status" aria-live="polite">
        Showing {filteredSites.length} of {sites.length} heritage sites
        {query.trim() ? ` for “${query.trim()}”` : ""}
      </p>

      {filteredSites.length > 0 ? (
        <HeritageGrid
          items={filteredSites.map((site, index) => ({
            slug: site.slug,
            name: site.name,
            location: site.location,
            description: site.description,
            imageSrc: site.thumbnail,
            imageAlt: site.imageAlt,
            categoryLabel: site.categoryLabel,
            priority: index === 0,
          }))}
        />
      ) : (
        <div className="text-center py-16 border border-dashed border-border rounded-card">
          <Typography variant="body">
            No heritage sites match your search. Try a different keyword or category.
          </Typography>
        </div>
      )}
    </div>
  );
}
