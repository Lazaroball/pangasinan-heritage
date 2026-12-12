import { Typography } from "@/components/atoms/Typography";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-primary-dark">
      <div className="max-w-content mx-auto px-4 md:px-8 py-16 md:py-20">
        <Typography variant="eyebrow" className="text-mint mb-3">
          {eyebrow}
        </Typography>
        <Typography variant="h1" className="text-white mb-4 max-w-2xl">
          {title}
        </Typography>
        <Typography variant="body" className="text-white/85 max-w-xl">
          {description}
        </Typography>
      </div>
    </section>
  );
}