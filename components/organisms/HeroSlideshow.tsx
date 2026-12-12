"use client";

import { useEffect, useState } from "react";
import { Image } from "@/components/atoms/Image";

interface Slide {
  src: string;
  alt: string;
}

const slides: Slide[] = [
  { src: "/images/hundred-islands.jpg", alt: "..." },
  { src: "/images/cape-bolinao.jpg", alt: "..." },
  { src: "/images/balungao-hot-spring.jpg", alt: "..." },
];

const SLIDE_DURATION_MS = 5000;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Respect prefers-reduced-motion: skip auto-advance entirely for those users.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAutoPlay(!query.matches);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [autoPlay]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            rounded={false}
            priority={index === 0}
            className="object-cover"
          />
        </div>
      ))}

      {/* Slide indicator dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => setActiveIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === activeIndex ? "w-6 bg-white" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}