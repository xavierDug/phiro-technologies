"use client";

import { useState } from "react";

import { useLiteMotion } from "@/components/motion/motion-provider";
import { cn } from "@/lib/utils";

/**
 * The Journal's topic strip: the posts' tags set large, drifting left, gold
 * serif stars between them. Hover or the toggle pauses it (it runs past 5 s,
 * so it needs one); on lite motion it stands still and the toggle is hidden.
 * The moving copy is decorative; the list itself is read once by screen readers.
 */
export function TopicMarquee({
  topics,
  label,
  pauseLabel,
  playLabel,
}: {
  topics: string[];
  label: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const lite = useLiteMotion();
  const [paused, setPaused] = useState(false);
  // Enough items that half the track is wider than any screen.
  const run = Array.from({ length: Math.max(1, Math.ceil(10 / topics.length)) }, () => topics).flat();

  return (
    <div className={cn("marquee relative py-10 sm:py-14", (paused || lite) && "is-paused")}>
      <ul className="sr-only" aria-label={label}>
        {topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
      {!lite && (
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
          className="absolute top-0 right-5 z-10 inline-flex h-9 items-center rounded-full border border-line-strong bg-paper px-3.5 font-mono text-xs tracking-[0.1em] text-muted uppercase transition-colors hover:border-ink hover:text-ink sm:right-10"
        >
          {paused ? playLabel : pauseLabel}
        </button>
      )}
      <div className="marquee-mask overflow-hidden">
        <div aria-hidden="true" className="marquee-track flex w-max">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-baseline">
              {run.map((topic, i) => (
                <span key={i} className="flex items-baseline">
                  <span className="pr-[0.35em] font-display text-[clamp(3rem,7vw,6.5rem)] leading-none font-medium tracking-[-0.05em] whitespace-nowrap text-ink/20 transition-colors duration-300 hover:text-ink">
                    {topic}
                  </span>
                  <span className="pr-[0.35em] font-serif text-[clamp(3rem,7vw,6.5rem)] leading-none text-gold italic">*</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
