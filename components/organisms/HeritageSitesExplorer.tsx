"use client";

import { useMemo, useState } from "react";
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

  const filteredSites = useMemo(() => {
    return sites.filter((site) => {
      const matchesCategory = category === "all" || site.category === category;
      const matchesQuery =
        query.trim().length === 0 ||
        site.name.toLowerCase().includes(query.toLowerCase()) ||
        site.location.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [sites, query, category]);

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <SearchForm onSearch={setQuery} className="md:max-w-sm" />
        <CategoryFilter options={categoryOptions} activeValue={category} onChange={setCategory} />
      </div>

      {filteredSites.length > 0 ? (
        <HeritageGrid
          items={filteredSites.map((site, index) => ({
            slug: site.slug,
            name: site.name,
            location: site.location,
            description: site.description,
            imageSrc: site.image,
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