"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useLiteMotion } from "@/components/motion/motion-provider";
import { cn } from "@/lib/utils";

type Lang = "en" | "fr";

const LANGS: readonly Lang[] = ["en", "fr"];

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
  label: string;
  groupLabel: string;
  names: Record<Lang, string>;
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
 * side. It runs by itself while the hero is in view (pausing under the
 * pointer); choosing a language with the switch stops it for good.
 *
 * The visual headline is aria-hidden: the real h1, in the page's language,
 * sits beside it for screen readers and search engines. Under reduced motion
 * or on modest hardware nothing runs by itself, and the switch swaps instantly.
 * The bars animate transform only.
 */
export function MarkerHeadline({
  copy,
  initial,
  badge,
  label,
  groupLabel,
  names,
  children,
}: MarkerHeadlineProps) {
  const lite = useLiteMotion();
  const root = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<Lang>(initial);
  const [target, setTarget] = useState<Lang>(initial);
  const [phase, setPhase] = useState<Phase>("idle");
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const timers = useRef<number[]>([]);

  const flipTo = useCallback(
    (next: Lang) => {
      setTarget(next);
      timers.current.forEach(window.clearTimeout);
      if (lite) {
        setShown(next);
        setPhase("idle");
        return;
      }
      setPhase("cover");
      timers.current = [
        window.setTimeout(() => {
          setShown(next);
          setPhase("reveal");
        }, COVER_MS),
        window.setTimeout(() => setPhase("idle"), COVER_MS + REVEAL_MS),
      ];
    },
    [lite]
  );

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
    if (lite || !auto || paused || !inView || phase !== "idle") return;
    const t = window.setTimeout(() => flipTo(shown === "en" ? "fr" : "en"), HOLD_MS);
    return () => window.clearTimeout(t);
  }, [lite, auto, paused, inView, phase, shown, flipTo]);

  const choose = (lang: Lang) => {
    setAuto(false);
    if (lang !== target) flipTo(lang);
  };

  const text = copy[shown];
  const lines = [...text.lines, null];

  return (
    <div ref={root} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <p className="fade-up flex items-center gap-3" style={{ "--delay": "0ms" } as React.CSSProperties}>
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-gold shadow-[0_0_0_4px_rgb(245_200_67/0.22)]"
          />
          <span className="eyebrow">{badge}</span>
        </p>
        <div
          className="fade-up flex items-center gap-4"
          style={{ "--delay": "120ms" } as React.CSSProperties}
        >
          <span className="eyebrow hidden sm:inline">{label}</span>
          <div
            role="group"
            aria-label={groupLabel}
            className="relative flex rounded-full border border-line-on-ink p-1"
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-y-1 left-1 w-12 rounded-full bg-gold transition-transform duration-500 ease-[var(--ease-expo)]",
                target === "fr" && "translate-x-12"
              )}
            />
            {LANGS.map((lang) => (
              <button
                key={lang}
                type="button"
                lang={lang}
                aria-pressed={target === lang}
                aria-label={names[lang]}
                onClick={() => choose(lang)}
                className={cn(
                  "relative h-11 w-12 rounded-full font-mono text-xs tracking-[0.14em] transition-colors duration-300",
                  target === lang ? "text-ink" : "text-on-ink-muted hover:text-on-ink"
                )}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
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
