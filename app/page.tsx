import Link from "next/link";
import { Hero } from "@/components/organisms/Hero";
import { HeritageGrid } from "@/components/organisms/HeritageGrid";
import { FeatureCard } from "@/components/molecules/FeatureCard";
import { CtaSection } from "@/components/organisms/CtaSection";
import { Typography } from "@/components/atoms/Typography";
import { heritageSites } from "@/lib/heritage-sites-data";

const benefits = [
  {
    icon: "mountain" as const,
    title: "Natural Wonders",
    description:
      "From the island-studded Lingayen Gulf to inland hot springs, explore landscapes shaped over centuries.",
  },
  {
    icon: "leaf" as const,
    title: "Cultural Heritage",
    description:
      "Discover landmarks and traditions that reflect Pangasinan's long history along the coast.",
  },
  {
    icon: "camera" as const,
    title: "Local Experiences",
    description:
      "Meet the communities and local guides who welcome visitors to their islands, towns, and springs.",
  },
  {
    icon: "waves" as const,
    title: "Sustainable Tourism",
    description:
      "Many sites are community-managed, keeping tourism connected to conservation of the coastline and forests.",
  },
];

export default function HomePage() {
  const featured = heritageSites;

  return (
    <>
      <Hero />

      <section className="bg-background py-16 md:py-24">
        <div className="max-w-content mx-auto px-4 md:px-8">
          <Typography variant="h2" className="mb-3">
            Explore Pangasinan
          </Typography>
          <Typography variant="body" className="max-w-2xl mb-10 md:mb-14">
            From island-studded coastlines to century-old landmarks, these are the places
            that define the province&apos;s natural and cultural character.
          </Typography>
          <HeritageGrid
            items={featured.map((site, index) => ({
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
        </div>
      </section>

      <section className="bg-mint/40 py-16 md:py-24">
        <div className="max-w-content mx-auto px-4 md:px-8">
          <Typography variant="h2" className="mb-3">
            Why Explore Pangasinan?
          </Typography>
          <Typography variant="body" className="max-w-2xl mb-10 md:mb-14">
            A province where nature, culture, and community come together.
          </Typography>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <FeatureCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Plan your next trip around Pangasinan"
        description="Browse the full list of destinations, from island beaches to cultural landmarks and quiet nature spots."
        ctaLabel="Discover Destinations"
        ctaHref="/destinations"
      />
    </>
  );
}