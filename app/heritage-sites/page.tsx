import type { Metadata } from "next";
import { PageHero } from "@/components/organisms/PageHero";
import { HeritageSitesExplorer } from "@/components/organisms/HeritageSitesExplorer";
import { heritageSites } from "@/lib/heritage-sites-data";

export const metadata: Metadata = {
  title: "Heritage Sites | Pangasinan Heritage Digital Showcase",
  description:
    "Browse Pangasinan's heritage sites, from Hundred Islands to Cape Bolinao Lighthouse and Balungao Hot Spring.",
};

export default function HeritageSitesPage() {
  return (
    <>
      <PageHero
        eyebrow="Heritage Sites"
        title="Places That Define Pangasinan"
        description="Search or filter to find natural, historical, and cultural sites across the province."
      />
      <section className="bg-background py-16 md:py-20">
        <div className="max-w-content mx-auto px-4 md:px-8">
          <HeritageSitesExplorer sites={heritageSites} />
        </div>
      </section>
    </>
  );
}