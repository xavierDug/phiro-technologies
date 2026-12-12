"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Check, Clock } from "lucide-react";

import { usePinned } from "@/components/motion/use-pinned";
import { buttonStyles } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { ScreenFit } from "@/components/ui/screen-fit";
import { cn } from "@/lib/utils";

export interface PackageChapter {
  id: string;
  name: string;
  /** Formatted on the server ("$790", "Quoted"). */
  price: string;
  blurb: string;
  delivery: string;
  features: string[];
  /** The badge text when this is the recommended package. */
  recommended?: string;
  cta: string;
  /** A real site of about this size, from the work. */
  image: { src: string; alt: string; width: number; height: number };
}

interface PackageChaptersProps {
  chapters: PackageChapter[];
  eyebrow: string;
  title: string;
  accent: string;
  terms: string;
  bookHref: string;
  /** Anchor id, so a "See pricing" link can land on the section. */
  id?: string;
}

/**
 * The Services page's moment: the three packages as chapters of one pinned
 * screen. Scrolling through the section (three screens tall) moves the active
 * package down the list; its details and a real site of about that size
 * crossfade in beside it. Clicking a name scrolls to its chapter.
 *
 * Unpinned (narrow or short screens) it is a plain switcher: the names are
 * buttons. Only opacity and transform change; under reduced motion the
 * crossfades are instant (globals.css). Server HTML shows the first package.
 */
export function PackageChapters({ chapters, eyebrow, title, accent, terms, bookHref, id }: PackageChaptersProps) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const pinned = usePinned();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!pinned) return;
    setActive(Math.min(chapters.length - 1, Math.max(0, Math.floor(p * chapters.length))));
  });

  const choose = (i: number) => {
    const el = ref.current;
    if (!pinned || !el) return setActive(i);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / chapters.length) * travel, behavior: "smooth" });
  };

  return (
    <section ref={ref} id={id} aria-labelledby="chapters-heading" className="chapters-pin scroll-mt-[4.5rem]" style={{ "--chapters": chapters.length } as React.CSSProperties}>
      <div className="chapters-stage">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-24 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-[4.5rem] lg:py-0">
          <div className="min-w-0">
            <p className="eyebrow mb-6">{eyebrow}</p>
            <h2 id="chapters-heading" className="max-w-[14ch] text-[clamp(2.5rem,4.4vw,4rem)]">
              <Headline title={title} accent={accent} />
            </h2>

            <ul className="mt-10 border-b border-line">
              {chapters.map((chapter, i) => {
                const on = i === active;
                return (
                  <li key={chapter.id} className="border-t border-line">
                    <button
                      type="button"
                      onClick={() => choose(i)}
                      aria-pressed={on}
                      className="group flex w-full items-baseline gap-5 py-5 text-left"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-2 shrink-0 -translate-y-1.5 rounded-full bg-gold transition-[opacity,transform] duration-500",
                          on ? "opacity-100" : "scale-50 opacity-0"
                        )}
                      />
                      <span
                        className={cn(
                          "font-display text-[clamp(2rem,3.4vw,3.25rem)] leading-none font-medium tracking-[-0.045em] transition-opacity duration-500",
                          on ? "opacity-100" : "opacity-30 group-hover:opacity-60"
                        )}
                      >
                        {chapter.name}
                      </span>
                      <span
                        className={cn(
                          "ml-auto font-display text-[1.375rem] font-medium tracking-[-0.03em] tabular-nums transition-opacity duration-500",
                          on ? "opacity-100" : "opacity-40"
                        )}
                      >
                        {chapter.price}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Every package's details share one grid cell, so switching never moves the layout. */}
            <div className="mt-7 grid">
              {chapters.map((chapter, i) => {
                const on = i === active;
                return (
                  <div
                    key={chapter.id}
                    inert={!on}
                    aria-hidden={!on}
                    className={cn(
                      "[grid-area:1/1] transition-[opacity,transform] duration-500 ease-[var(--ease-expo)]",
                      on ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <p className="max-w-[30rem] leading-relaxed text-muted">{chapter.blurb}</p>
                      {chapter.recommended && (
                        <span className="inline-flex h-7 items-center rounded-full bg-gold px-3 font-mono text-[0.6875rem] tracking-[0.14em] text-on-gold uppercase">
                          {chapter.recommended}
                        </span>
                      )}
                    </div>
                    <p className="mt-4 flex items-start gap-2.5 text-sm">
                      <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
                      {chapter.delivery}
                    </p>
                    <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-[0.9375rem] sm:grid-cols-2">
                      {chapter.features.map((feature) => (
                        <li key={feature} className="flex gap-2.5">
                          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={bookHref}
                      data-package={chapter.id}
                      className={cn(buttonStyles({ variant: chapter.recommended ? "gold" : "outline" }), "mt-7")}
                    >
                      {chapter.cta}
                      <ArrowUpRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                );
              })}
            </div>

            <p className="mt-7 font-mono text-xs text-faint">{terms}</p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] border border-line bg-night-high">
            <div
              aria-hidden="true"
              className="absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px]"
            />
            {chapters.map((chapter, i) => {
              const on = i === active;
              return (
                <div
                  key={chapter.id}
                  aria-hidden={!on}
                  className={cn(
                    "absolute inset-[8%] transition-[opacity,transform] duration-[500ms,900ms] ease-[ease,var(--ease-expo)]",
                    on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  )}
                >
                  <ScreenFit
                    src={chapter.image.src}
                    alt={on ? chapter.image.alt : ""}
                    width={chapter.image.width}
                    height={chapter.image.height}
                    sizes="(max-width: 1024px) 90vw, 620px"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
