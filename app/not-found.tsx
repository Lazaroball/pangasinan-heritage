import type { Metadata } from "next";
import { Typography } from "@/components/atoms/Typography";
import { ButtonLink } from "@/components/atoms/Button";

export const metadata: Metadata = {
  title: "Page Not Found | Pangasinan Heritage Digital Showcase",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="max-w-content mx-auto px-4 md:px-8 text-center flex flex-col items-center">
        <Typography variant="eyebrow" className="mb-3">
          404
        </Typography>
        <Typography variant="h1" className="mb-4">
          Page not found
        </Typography>
        <Typography variant="body" className="max-w-md mb-8">
          The page you are looking for may have been moved. Try the home page or browse the
          heritage sites instead.
        </Typography>
        <div className="flex flex-col sm:flex-row gap-3">
          <ButtonLink href="/">Go to Home</ButtonLink>
          <ButtonLink href="/heritage-sites" variant="secondary">
            Browse Heritage Sites
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
