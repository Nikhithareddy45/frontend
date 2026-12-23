"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

export interface HeroSlideData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageLabel: string;
}

// npm install embla-carousel-react embla-carousel-autoplay
export default function HeroCarousel({ slides }: { slides: HeroSlideData[] }) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false, playOnInit: !prefersReducedMotion }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="relative" aria-label="Featured collections">
      <div className="overflow-hidden h-[60%]" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide) => (
            <div key={slide.id} className="min-w-0 flex-[0_0_100%]">
              <div className="grid gap-0 bg-(--color-bg-secondary) sm:grid-cols-2">
                <div className="flex flex-col justify-center gap-4 px-6 py-10 sm:px-12 sm:py-16">
                  <span className="font-body text-xs uppercase tracking-[0.25em] text-(--color-accent)">
                    {slide.eyebrow}
                  </span>
                  <h1 className="font-heading text-3xl text-(--color-text) sm:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="max-w-sm text-sm text-(--color-text)/75 sm:text-base">
                    {slide.description}
                  </p>
                  <Link
                    href={slide.ctaHref}
                    className="mt-2 inline-flex w-fit items-center rounded-full bg-(--color-accent) px-6 py-2.5 text-sm text-(--color-bg) transition hover:bg-(--color-accent-hover)"
                  >
                    {slide.ctaLabel}
                  </Link>
                </div>
                <div className="px-6 pb-10 sm:p-0">
                  <PlaceholderImage
                    label={slide.imageLabel}
                    aspect="aspect-[4/3] sm:aspect-auto sm:h-full"
                    className="rounded-xl sm:rounded-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={scrollPrev}
        className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-(--color-bg)/80 text-(--color-text) shadow transition hover:bg-(--color-bg) sm:flex"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={scrollNext}
        className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-(--color-bg)/80 text-(--color-text) shadow transition hover:bg-(--color-bg) sm:flex"
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => scrollTo(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === selectedIndex
                ? "w-6 bg-(--color-accent)"
                : "w-1.5 bg-(--color-text)/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
