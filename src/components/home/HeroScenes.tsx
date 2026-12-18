"use client";

import Image from "next/image";
import { useScrollProgress } from "@/components/motion/useScrollProgress";

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The restored facade, framed like a product shot: it starts inset with
 * rounded corners and opens to the full width of the screen as the visitor
 * scrolls toward it.
 */
export function ExpandingFacade({ alt, caption }: { alt: string; caption: string }) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>({ start: 0.95, end: 0.12 });
  const p = ease(progress);
  const inset = (1 - p) * 6; // % on each side
  const radius = (1 - p) * 28 + 0; // px

  return (
    <figure ref={ref} className="relative">
      <div
        className="relative h-[68svh] min-h-[22rem] overflow-hidden sm:h-[82svh] lg:h-[92svh]"
        style={{ clipPath: `inset(0 ${inset}% round ${radius}px)` }}
      >
        <Image
          src="/images/project/facade-after.webp"
          alt={alt}
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-[50%_68%]"
          style={{ transform: `scale(${1.12 - p * 0.12})` }}
        />
      </div>
      <figcaption className="t-small mx-auto mt-4 max-w-3xl px-5 text-center text-muted sm:px-6">{caption}</figcaption>
    </figure>
  );
}

/**
 * The same facade on Myasnikyan Street, today and after the project. A tall
 * track pins the picture while scrolling wipes "after" across "today"; a
 * bronze seam marks the edge between the two.
 */
export function FacadeScrub({
  before,
  after,
}: {
  before: { alt: string; label: string; caption: string };
  after: { alt: string; label: string; caption: string };
}) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>({ measure: "track" });
  // Hold "today" for the first fifth, wipe across the middle, hold "after".
  const wipe = ease(Math.min(1, Math.max(0, (progress - 0.18) / 0.62)));
  const edge = (1 - wipe) * 100;
  const showAfter = wipe > 0.5;

  return (
    <div ref={ref} className="relative h-[240svh]">
      <div className="sticky top-[var(--header-h)] flex h-[calc(100svh-var(--header-h))] items-center">
        <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-6 md:px-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-mist sm:aspect-[16/10] lg:aspect-[16/8.5]">
            <Image
              src="/images/project/facade-before.webp"
              alt={before.alt}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${edge}%)` }}>
              <Image
                src="/images/project/facade-after.webp"
                alt={after.alt}
                fill
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover object-[50%_68%]"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-accent shadow-[0_0_0_1px_rgb(28_28_26/0.15)]"
              style={{ left: `${edge}%`, opacity: wipe > 0.001 && wipe < 0.999 ? 1 : 0 }}
            />
            <div className="absolute left-4 top-4 flex gap-2 sm:left-6 sm:top-6">
              <span
                className={
                  "rounded-full px-3.5 py-1.5 text-[0.8125rem] font-semibold backdrop-blur-md transition-colors duration-300 " +
                  (showAfter ? "bg-paper/55 text-ink/60" : "bg-night text-on-dark")
                }
              >
                {before.label}
              </span>
              <span
                className={
                  "rounded-full px-3.5 py-1.5 text-[0.8125rem] font-semibold backdrop-blur-md transition-colors duration-300 " +
                  (showAfter ? "bg-accent text-ink" : "bg-paper/55 text-ink/60")
                }
              >
                {after.label}
              </span>
            </div>
          </div>
          <div className="relative mx-auto mt-5 min-h-[3.5rem] max-w-2xl text-center">
            <p
              className="t-small absolute inset-x-0 top-0 text-muted transition-opacity duration-300"
              style={{ opacity: showAfter ? 0 : 1 }}
              aria-hidden={showAfter}
            >
              {before.caption}
            </p>
            <p
              className="t-small absolute inset-x-0 top-0 text-muted transition-opacity duration-300"
              style={{ opacity: showAfter ? 1 : 0 }}
              aria-hidden={!showAfter}
            >
              {after.caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
