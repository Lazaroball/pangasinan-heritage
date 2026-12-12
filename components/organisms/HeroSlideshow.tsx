"use client";

import { useEffect, useState } from "react";
import { Image } from "@/components/atoms/Image";

interface Slide {
  src: string;
}

// Decorative background photos (the hero heading carries the meaning), so alt="".
const slides: Slide[] = [
  { src: "/images/hundred-islands-hero.webp" },
  { src: "/images/cape-bolinao-hero.webp" },
  { src: "/images/balungao-hot-spring.webp" },
];

const SLIDE_DURATION_MS = 5000;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  // Only the first photo is in the initial HTML. The others are added after the
  // page has loaded, so they don't compete with it on slow 3G/4G connections.
  const [loadRest, setLoadRest] = useState(false);

  // Respect prefers-reduced-motion: no auto-advance for those users.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);

    const start = () => setTimeout(() => setLoadRest(true), 1500);
    if (document.readyState === "complete") {
      const t = start();
      return () => clearTimeout(t);
    }
    let t: ReturnType<typeof setTimeout>;
    const onLoad = () => (t = start());
    window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!playing || !loadRest) return;
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [playing, loadRest]);

  return (
    <div className="absolute inset-0">
      <div aria-hidden="true">
        {slides.map((slide, index) =>
          index === 0 || loadRest ? (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === activeIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                rounded={false}
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ) : null
        )}
      </div>

      {/* WCAG 2.2.2: moving content that lasts more than 5 seconds needs a pause control. */}
      <div className="absolute bottom-4 right-4 md:bottom-6 md:right-8 z-20 flex items-center gap-3">
        <div className="flex gap-2" aria-hidden="true">
          {slides.map((slide, index) => (
            <span
              key={slide.src}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-6 bg-white" : "w-1.5 bg-white/60"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={!playing}
          aria-label={playing ? "Pause background slideshow" : "Play background slideshow"}
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/40 text-white
                     hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {playing ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
