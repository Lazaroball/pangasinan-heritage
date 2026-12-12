import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/molecules/Breadcrumb";
import { Image } from "@/components/atoms/Image";
import { Typography } from "@/components/atoms/Typography";
import { Icon } from "@/components/atoms/Icon";
import { HeritageGrid } from "@/components/organisms/HeritageGrid";
import { CtaSection } from "@/components/organisms/CtaSection";
import {
  heritageSites,
  getHeritageSiteBySlug,
  getRelatedHeritageSites,
} from "@/lib/heritage-sites-data";

interface HeritageSiteDetailPageProps {
  params: { slug: string };
}

// Required for static export: pre-renders one page per site at build time.
export function generateStaticParams() {
  return heritageSites.map((site) => ({ slug: site.slug }));
}

export function generateMetadata({ params }: HeritageSiteDetailPageProps): Metadata {
  const site = getHeritageSiteBySlug(params.slug);
  if (!site) return {};
  return {
    title: `${site.name} | Pangasinan Heritage Digital Showcase`,
    description: site.description,
  };
}

export default function HeritageSiteDetailPage({ params }: HeritageSiteDetailPageProps) {
  const site = getHeritageSiteBySlug(params.slug);
  if (!site) notFound();

  const related = getRelatedHeritageSites(site.slug);

  return (
    <>
      <section className="bg-background py-6 md:py-8">
        <div className="max-w-content mx-auto px-4 md:px-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Heritage Sites", href: "/heritage-sites" },
              { label: site.name },
            ]}
          />
        </div>
      </section>

      <section className="max-w-content mx-auto px-4 md:px-8 pb-12">
        <Image
          src={site.image}
          alt={site.imageAlt}
          width={1200}
          height={675}
          aspectRatio="wide"
          priority
        />
      </section>

      <section className="max-w-content mx-auto px-4 md:px-8 pb-16">
        <div className="flex items-center gap-1.5 text-text-muted mb-3">
          <Icon name="map-pin" size={16} />
          <Typography variant="small">{site.location}</Typography>
          <span className="text-border" aria-hidden="true">•</span>
          <Typography variant="small">{site.categoryLabel}</Typography>
        </div>

        <Typography variant="h1" className="mb-4">
          {site.name}
        </Typography>
        <Typography variant="body" className="max-w-2xl mb-10">
          {site.intro}
        </Typography>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 flex flex-col gap-8">
            <div>
              <Typography variant="h2" as="h2" className="text-2xl mb-3">
                About the Destination
              </Typography>
              <Typography variant="body">{site.about}</Typography>
            </div>

            <div>
              <Typography variant="h2" as="h2" className="text-2xl mb-3">
                Why It Matters
              </Typography>
              <Typography variant="body">{site.significance}</Typography>
            </div>

            <div>
              <Typography variant="h2" as="h2" className="text-2xl mb-3">
                Visitor Highlights
              </Typography>
              <ul className="flex flex-col gap-2">
                {site.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <Icon name="leaf" size={16} className="text-primary mt-1 flex-shrink-0" />
                    <Typography variant="body" as="span">
                      {highlight}
                    </Typography>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="bg-mint/50 rounded-card p-6 h-fit">
            <Typography variant="h3" className="text-lg mb-4">
              Practical Information
            </Typography>
            <dl className="flex flex-col gap-4">
              {site.visitorInfo.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium text-text-secondary mb-1">{item.label}</dt>
                  <dd className="text-sm text-text-primary">{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mint/30 py-16">
          <div className="max-w-content mx-auto px-4 md:px-8">
            <Typography variant="h2" className="mb-8">
              Related Heritage Sites
            </Typography>
            <HeritageGrid
              items={related.map((relatedSite) => ({
                slug: relatedSite.slug,
                name: relatedSite.name,
                location: relatedSite.location,
                description: relatedSite.description,
                imageSrc: relatedSite.thumbnail,
                imageAlt: relatedSite.imageAlt,
                categoryLabel: relatedSite.categoryLabel,
              }))}
            />
          </div>
        </section>
      )}

      <CtaSection
        title="Ready to explore more of Pangasinan?"
        description="Browse the full list of heritage sites and plan your next stop."
        ctaLabel="Back to Heritage Sites"
        ctaHref="/heritage-sites"
      />
    </>
  );
}