"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type Lang = "fr" | "en";

const LANGS: readonly Lang[] = ["fr", "en"];

interface Shot {
  src: string;
  alt: string;
  /** Shown in the address bar, so the switch reads as a real URL change. */
  url: string;
}

interface BilingualFlipProps {
  shots: Record<Lang, Shot>;
  /** The language shown first: the page's own. */
  initial: Lang;
  label: string;
  groupLabel: string;
  names: Record<Lang, string>;
}

/**
 * The home hero's signature: a real bilingual client site in browser chrome,
 * with a FR/EN switch in the address bar. Both screenshots are in the HTML
 * (the second is stacked on the first), so switching is an opacity crossfade
 * with nothing to load. Only opacity and transform animate.
 */
export function BilingualFlip({ shots, initial, label, groupLabel, names }: BilingualFlipProps) {
  const [lang, setLang] = useState<Lang>(initial);

  return (
    <div className="browser-frame rounded-b-none">
      <div className="flex items-center gap-4 border-b border-line bg-card px-3.5 py-2">
        <div aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-panel" />
          <span className="size-2.5 rounded-full bg-panel" />
          <span className="size-2.5 rounded-full bg-panel" />
        </div>
        <p
          aria-hidden="true"
          className="mx-auto hidden max-w-xs min-w-0 flex-1 truncate rounded-full bg-paper px-4 py-1.5 text-center font-mono text-xs text-faint sm:block"
        >
          {shots[lang].url}
        </p>
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <span className="eyebrow hidden md:inline">{label}</span>
          <div role="group" aria-label={groupLabel} className="relative flex rounded-full bg-panel p-1">
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-y-1 left-1 w-12 rounded-full bg-ink transition-transform duration-500 ease-[var(--ease-expo)]",
                lang === "en" && "translate-x-12"
              )}
            />
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                lang={l}
                aria-pressed={lang === l}
                aria-label={names[l]}
                onClick={() => setLang(l)}
                className={cn(
                  "relative h-11 w-12 rounded-full font-mono text-xs tracking-[0.14em] transition-colors duration-300",
                  lang === l ? "text-paper" : "text-muted hover:text-ink"
                )}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="relative">
        {LANGS.map((l) => (
          <Image
            key={l}
            src={shots[l].src}
            alt={shots[l].alt}
            width={2400}
            height={1518}
            priority={l === initial}
            sizes="(max-width: 1280px) 100vw, 1200px"
            aria-hidden={l !== lang}
            className={cn(
              "w-full transition-opacity duration-500 ease-out",
              l !== initial && "absolute inset-0",
              l === lang ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
      </div>
    </div>
  );
}
