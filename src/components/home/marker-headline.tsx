"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useLiteMotion } from "@/components/motion/motion-provider";

type Lang = "en" | "fr";

export interface HeadlineCopy {
  lines: string[];
  accentLead: string;
  accent: string;
}

interface MarkerHeadlineProps {
  copy: Record<Lang, HeadlineCopy>;
  /** The page's language: shown first, and the one the real h1 is in. */
  initial: Lang;
  badge: string;
  /** Set beside the headline's last lines on wide screens, under it otherwise. */
  children?: React.ReactNode;
}

/** How long each language rests on screen before the marker swaps it. */
const HOLD_MS = 4200;
/** Bars cover (≈450 ms plus the line stagger), then the words swap underneath. */
const COVER_MS = 620;
const REVEAL_MS = 640;

type Phase = "idle" | "cover" | "reveal";

/**
 * The home hero's signature. A gold marker sweeps across each line of the
 * headline, the words swap language underneath it, and it lifts off the other
 * side. It runs by itself while the hero is in view and pauses under the
 * pointer.
 *
 * The visual headline is aria-hidden: the real h1, in the page's language,
 * sits beside it for screen readers and search engines. Under reduced motion
 * or on modest hardware it never flips: the headline stays in the page's
 * language. The bars animate transform only.
 */
export function MarkerHeadline({ copy, initial, badge, children }: MarkerHeadlineProps) {
  const lite = useLiteMotion();
  const root = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<Lang>(initial);
  const [phase, setPhase] = useState<Phase>("idle");
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const timers = useRef<number[]>([]);

  const flipTo = useCallback((next: Lang) => {
    timers.current.forEach(window.clearTimeout);
    setPhase("cover");
    timers.current = [
      window.setTimeout(() => {
        setShown(next);
        setPhase("reveal");
      }, COVER_MS),
      window.setTimeout(() => setPhase("idle"), COVER_MS + REVEAL_MS),
    ];
  }, []);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The automatic flip: the first one waits for the entrance to finish.
  useEffect(() => {
    if (lite || paused || !inView || phase !== "idle") return;
    const t = window.setTimeout(() => flipTo(shown === "en" ? "fr" : "en"), HOLD_MS);
    return () => window.clearTimeout(t);
  }, [lite, paused, inView, phase, shown, flipTo]);

  // Should the lite tier switch on mid-cycle (reduced motion turned on), settle back.
  useEffect(() => {
    if (!lite) return;
    timers.current.forEach(window.clearTimeout);
    setPhase("idle");
    setShown(initial);
  }, [lite, initial]);

  const text = copy[shown];
  const lines = [...text.lines, null];

  return (
    <div ref={root} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="flex items-center">
        <p className="fade-up flex items-center gap-3" style={{ "--delay": "0ms" } as React.CSSProperties}>
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-gold shadow-[0_0_0_4px_rgb(245_200_67/0.22)]"
          />
          <span className="eyebrow">{badge}</span>
        </p>
      </div>

      <div className="relative mt-10 sm:mt-12">
        <div
          aria-hidden="true"
          lang={shown}
          data-phase={phase}
          className="marker font-display text-[clamp(2.6rem,8vw,7.5rem)] leading-[0.92] font-medium tracking-[-0.055em] whitespace-nowrap"
        >
          {lines.map((line, i) => (
            // `.word-mask` is inline-block (unlayered CSS beats utilities), so a plain block wrapper sets the line.
            <span key={i} className="block">
              <span className="word-mask">
                <span className="word-rise" style={{ "--i": i * 2 } as React.CSSProperties}>
                  <span className="marker-line" style={{ "--l": i } as React.CSSProperties}>
                    {line ?? (
                      <>
                        {text.accentLead && `${text.accentLead} `}
                        <span className="accent-on-ink pr-[0.04em]">{text.accent}</span>.
                      </>
                    )}
                    <span className="marker-bar" />
                  </span>
                </span>
              </span>
            </span>
          ))}
        </div>
        {/* From xl the longest line (FR, line 2) ends short of this column; below, it stacks. */}
        {children && (
          <div className="mt-12 sm:mt-14 xl:absolute xl:right-0 xl:bottom-0 xl:mt-0 xl:w-[20rem]">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
