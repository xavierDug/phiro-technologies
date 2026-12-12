"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

import { usePinned } from "@/components/motion/use-pinned";
import { ScreenFit } from "@/components/ui/screen-fit";
import { cn } from "@/lib/utils";

export interface CaseScreen {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Phone captures get a phone frame instead of browser chrome. */
  phone?: boolean;
}

/**
 * A case study's moment: its screens as chapters of one pinned stage, a
 * screen per scroll step, each shown whole in its own frame (ScreenFit).
 * Each new screen wipes up over the last (the layer rises while its frame
 * slides the other way); the panel beside the stage names it and the bars
 * jump to any chapter. Unpinned (narrow or short screens) the bars are
 * the only control. Only transforms change; reduced motion makes the wipes
 * instant (globals.css). Server HTML shows the first screen.
 */
export function CaseScreens({ screens, label }: { screens: CaseScreen[]; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const pinned = usePinned();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!pinned) return;
    setActive(Math.min(screens.length - 1, Math.max(0, Math.floor(p * screens.length))));
  });

  const choose = (i: number) => {
    const el = ref.current;
    if (!pinned || !el) return setActive(i);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / screens.length) * travel, behavior: "smooth" });
  };

  const total = String(screens.length).padStart(2, "0");

  return (
    <section
      ref={ref}
      aria-labelledby="screens-heading"
      className="chapters-pin"
      style={{ "--chapters": screens.length } as React.CSSProperties}
    >
      <div className="chapters-stage">
        <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-5 py-16 sm:px-10 lg:py-10">
          <h2 id="screens-heading" className="eyebrow mb-6">
            {label}
          </h2>
          <div className="flex min-h-0 flex-col gap-4 lg:flex-1 lg:flex-row lg:gap-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-line bg-night-high sm:aspect-[16/10] lg:order-2 lg:aspect-auto lg:flex-1">
              <div
                aria-hidden="true"
                className="absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px]"
              />
              {screens.map((screen, i) => (
                <div
                  key={screen.src}
                  data-in={i <= active || undefined}
                  aria-hidden={i !== active}
                  className="wipe-layer absolute inset-0 overflow-hidden bg-night-high"
                >
                  <div className="wipe-inner absolute inset-[6%] sm:inset-[7%]">
                    <ScreenFit
                      src={screen.src}
                      alt={i === active ? screen.alt : ""}
                      width={screen.width}
                      height={screen.height}
                      phone={screen.phone}
                      sizes={screen.phone ? "(max-width: 1024px) 40vw, 360px" : "(max-width: 1024px) 90vw, 900px"}
                      priority={i === 0}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-[20px] border border-line bg-panel p-5 sm:p-7 lg:order-1 lg:w-[22rem] lg:shrink-0 lg:self-end">
              <p className="font-mono text-xs tracking-[0.14em] text-gold tabular-nums">
                {String(active + 1).padStart(2, "0")} / {total}
              </p>
              <p aria-live="polite" className="mt-3 font-display text-[1.375rem] leading-snug font-medium tracking-[-0.025em]">
                {screens[active].alt}
              </p>
              <div className="mt-5 flex gap-1">
                {screens.map((screen, i) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => choose(i)}
                    aria-label={screen.alt}
                    aria-pressed={i === active}
                    className="group grid h-11 w-10 place-items-center"
                  >
                    <span
                      className={cn(
                        "h-1 w-full rounded-full transition-colors duration-300",
                        i === active ? "bg-gold" : "bg-white/20 group-hover:bg-white/40"
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
