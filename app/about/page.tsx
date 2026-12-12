import type { Metadata } from "next";
import { PageHero } from "@/components/organisms/PageHero";
import { CtaSection } from "@/components/organisms/CtaSection";
import { Typography } from "@/components/atoms/Typography";
import { Icon } from "@/components/atoms/Icon";

export const metadata: Metadata = {
  title: "About | Pangasinan Heritage Digital Showcase",
  description: "Learn about the mission behind the Pangasinan Heritage Digital Showcase.",
};

const pillars = [
  {
    icon: "mountain" as const,
    title: "Natural Heritage",
    description:
      "Documenting the province's islands, coastlines, hot springs, and forests as living parts of its identity, not just tourist stops.",
  },
  {
    icon: "leaf" as const,
    title: "Cultural Heritage",
    description:
      "Recognizing the landmarks, traditions, and communities that give Pangasinan its distinct character.",
  },
  {
    icon: "waves" as const,
    title: "Sustainable Tourism",
    description:
      "Highlighting community-managed sites and encouraging travel that respects the places being visited.",
  },
  {
    icon: "camera" as const,
    title: "Digital Preservation",
    description:
      "Using a simple, accessible website to make this information easy to find, read, and share.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Pangasinan Heritage"
        title="Documenting a Province, One Site at a Time"
        description="This showcase brings together Pangasinan's natural and cultural heritage in one accessible, easy-to-navigate place."
      />

      <section className="bg-background py-16 md:py-20">
        <div className="max-w-content mx-auto px-4 md:px-8 max-w-3xl">
          <Typography variant="h2" className="mb-4">
            Our Mission
          </Typography>
          <Typography variant="body" className="mb-4">
            The Pangasinan Heritage Digital Showcase was created to give visitors, students,
            and residents a clear, well-organized way to learn about the province&apos;s
            heritage sites — from the islands of Alaminos to the hot springs of Balungao.
          </Typography>
          <Typography variant="body">
            Built as a digital heritage project, the site focuses on presenting accurate,
            readable information about each destination rather than acting as a booking
            platform, so the content stays useful for research, trip planning, and general
            interest alike.
          </Typography>
        </div>
      </section>

      <section className="bg-mint/30 py-16 md:py-20">
        <div className="max-w-content mx-auto px-4 md:px-8">
          <Typography variant="h2" className="mb-3">
            Why Pangasinan&apos;s Heritage Matters
          </Typography>
          <Typography variant="body" className="max-w-2xl mb-10">
            Pangasinan&apos;s identity is shaped by its coastline, its landmarks, and the
            communities that maintain them. This project treats each of those as connected
            parts of one story.
          </Typography>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="bg-surface rounded-card border border-border/60 p-6">
                <div className="w-11 h-11 rounded-full bg-mint flex items-center justify-center mb-4">
                  <Icon name={pillar.icon} size={20} className="text-primary-dark" />
                </div>
                <Typography variant="h3" className="text-lg mb-2">
                  {pillar.title}
                </Typography>
                <Typography variant="small">{pillar.description}</Typography>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="See the heritage sites for yourself"
        description="Browse the full list of destinations covered in this showcase."
        ctaLabel="Explore Heritage Sites"
        ctaHref="/heritage-sites"
      />
    </>
  );
}