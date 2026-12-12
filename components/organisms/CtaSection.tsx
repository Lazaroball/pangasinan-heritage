import Link from "next/link";
import { Typography } from "@/components/atoms/Typography";
import { Button } from "@/components/atoms/Button";

interface CtaSectionProps {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export function CtaSection({ title, description, ctaLabel, ctaHref }: CtaSectionProps) {
  return (
    <section className="bg-mint">
      <div className="max-w-content mx-auto px-4 md:px-8 py-16 md:py-20 text-center flex flex-col items-center">
        <Typography variant="h2" className="mb-3 max-w-2xl">
          {title}
        </Typography>
        <Typography variant="body" className="max-w-xl mb-8">
          {description}
        </Typography>
        <Link href={ctaHref}>
          <Button variant="primary">{ctaLabel}</Button>
        </Link>
      </div>
    </section>
  );
}