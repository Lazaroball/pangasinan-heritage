import type { Metadata } from "next";
import { PageHero } from "@/components/organisms/PageHero";
import { HeritageGrid } from "@/components/organisms/HeritageGrid";
import { CtaSection } from "@/components/organisms/CtaSection";
import { Typography } from "@/components/atoms/Typography";
import { heritageSites } from "@/lib/heritage-sites-data";

export const metadata: Metadata = {
  title: "Destinations | Pangasinan Heritage Digital Showcase",
  description: "Discover nature and cultural destinations across Pangasinan.",
};

function toCardProps(sites: typeof heritageSites) {
  return sites.map((site, index) => ({
    slug: site.slug,
    name: site.name,
    location: site.location,
    description: site.description,
    imageSrc: site.thumbnail,
    imageAlt: site.imageAlt,
    categoryLabel: site.categoryLabel,
    priority: index === 0,
  }));
}

export default function DestinationsPage() {
  const natureSites = heritageSites.filter(
    (site) => site.category === "nature" || site.category === "relaxation"
  );
  const culturalSites = heritageSites.filter(
    (site) => site.category === "cultural" || site.category === "historical"
  );

  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Where Will You Go First?"
        description="From island coastlines to historic landmarks and quiet forest springs, plan your route through Pangasinan."
      />

      <section className="bg-background py-16 md:py-20">
        <div className="max-w-content mx-auto px-4 md:px-8">
          <Typography variant="h2" className="mb-3">
            Popular Destinations
          </Typography>
          <Typography variant="body" className="max-w-2xl mb-10">
            The province&apos;s most-visited sites, loved for their scenery and accessibility.
          </Typography>
          <HeritageGrid items={toCardProps(heritageSites)} />
        </div>
      </section>

      <section className="bg-mint/30 py-16 md:py-20">
        <div className="max-w-content mx-auto px-4 md:px-8">
          <Typography variant="h2" className="mb-3">
            Nature Destinations
          </Typography>
          <Typography variant="body" className="max-w-2xl mb-10">
            Islands, coastlines, and springs shaped by Pangasinan&apos;s natural geography.
          </Typography>
          {natureSites.length > 0 ? (
            <HeritageGrid items={toCardProps(natureSites)} />
          ) : (
            <Typography variant="body">More nature destinations coming soon.</Typography>
          )}
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="max-w-content mx-auto px-4 md:px-8">
          <Typography variant="h2" className="mb-3">
            Cultural &amp; Historical Destinations
          </Typography>
          <Typography variant="body" className="max-w-2xl mb-10">
            Landmarks that reflect the province&apos;s history and identity.
          </Typography>
          {culturalSites.length > 0 ? (
            <HeritageGrid items={toCardProps(culturalSites)} />
          ) : (
            <Typography variant="body">More cultural destinations coming soon.</Typography>
          )}
        </div>
      </section>

      <section className="bg-primary-dark py-16 md:py-20">
        <div className="max-w-content mx-auto px-4 md:px-8 max-w-2xl">
          <Typography variant="h2" className="text-white mb-4">
            Travel Inspiration
          </Typography>
          <Typography variant="body" className="text-white/85">
            Pair a morning at Hundred Islands with an afternoon sunset at Cape Bolinao
            Lighthouse, or unwind at Balungao Hot Spring after a day of island-hopping.
            Pangasinan&apos;s destinations are close enough together to combine into a single,
            unhurried itinerary.
          </Typography>
        </div>
      </section>

      <CtaSection
        title="Start exploring Pangasinan's heritage"
        description="Dive into the full list of heritage sites, complete with visitor information."
        ctaLabel="View All Heritage Sites"
        ctaHref="/heritage-sites"
      />
    </>
  );
}