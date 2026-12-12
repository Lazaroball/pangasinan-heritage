import Link from "next/link";
import { HeroSlideshow } from "@/components/organisms/HeroSlideshow";
import { Typography } from "@/components/atoms/Typography";
import { Button } from "@/components/atoms/Button";

export function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[70vh] min-h-[480px] md:h-[85vh] w-full overflow-hidden">
        <HeroSlideshow />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-primary-dark/20 to-transparent" />

        <div className="relative h-full max-w-content mx-auto px-4 md:px-8 flex flex-col justify-end pb-16 md:pb-24">
          <Typography variant="eyebrow" className="text-mint mb-3">
            Pangasinan Provincial Tourism
          </Typography>
          <Typography variant="display" className="text-white max-w-2xl mb-4">
            Discover the Heritage of Pangasinan
          </Typography>
          <Typography variant="body" className="text-white/90 max-w-xl mb-8">
            Explore the province&apos;s iconic destinations, cultural treasures, and natural wonders.
          </Typography>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/heritage-sites">
              <Button variant="primary" className="w-full sm:w-auto">
                Explore Heritage Sites
              </Button>
            </Link>
            <Link href="/destinations">
              <Button variant="outline" className="w-full sm:w-auto">
                Discover Destinations
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}