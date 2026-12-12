import Link from "next/link";
import { Image } from "@/components/atoms/Image";
import { Typography } from "@/components/atoms/Typography";
import { Icon } from "@/components/atoms/Icon";

export interface HeritageCardProps {
  slug: string;
  name: string;
  location: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  categoryLabel?: string;
  priority?: boolean;
}

export function HeritageCard({
  slug,
  name,
  location,
  description,
  imageSrc,
  imageAlt,
  categoryLabel,
  priority = false,
}: HeritageCardProps) {
  return (
    <Link
      href={`/heritage-sites/${slug}`}
      className="group block bg-surface rounded-card shadow-card overflow-hidden border border-border/60
                 hover:shadow-lg transition-shadow duration-200
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="relative">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={640}
          height={480}
          aspectRatio="wide"
          rounded={false}
          priority={priority}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {categoryLabel && (
          <span className="absolute top-3 left-3 bg-white/95 text-primary-dark text-xs font-medium px-3 py-1 rounded-full">
            {categoryLabel}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1.5 text-text-muted mb-2">
          <Icon name="map-pin" size={14} />
          <Typography variant="caption">{location}</Typography>
        </div>
        <Typography variant="h3" className="mb-2">
          {name}
        </Typography>
        <Typography variant="body" className="mb-4">
          {description}
        </Typography>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          Explore
          <Icon name="arrow-right" size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}