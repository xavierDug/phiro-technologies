import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Headline } from "@/components/ui/headline";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** Real captures of shipped work. Alt text comes from the dictionary, same order. */
const SCREENS = [
  { src: "/members-mobile-site.png", width: 440, height: 980 },
  { src: "/members-mobile-app.png", width: 438, height: 954 },
] as const;

/**
 * Two phones on a dark band, set at different heights in a ruled two-column
 * grid. The band stops short of the section's end, so the phones hang over
 * its edge onto the paper below: the layering is just a shorter background.
 * A deliberate exception to "dark band only at the close of the page".
 */
export function MobileShowcase({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.mobile;

  return (
    <section aria-labelledby="mobile-showcase" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-[clamp(6rem,14vw,11rem)] bg-ink"
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-24 sm:px-10 sm:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8 text-on-ink">
          <div className="min-w-0">
            <p className="eyebrow mb-6 flex items-center gap-2.5 !text-on-ink-faint">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
              {copy.eyebrow}
            </p>
            <h2 id="mobile-showcase" className="max-w-[13ch] text-[clamp(2.5rem,5vw,4.5rem)]">
              <Headline title={copy.title} accent={copy.accent} onInk />
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-lg leading-relaxed text-on-ink-muted">{copy.description}</p>
            <Link
              href={localePath("/projects", locale)}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
            >
              {copy.link}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        <Reveal className="mt-14 grid grid-cols-2 border-l border-line-on-ink sm:mt-20">
          {SCREENS.map((screen, i) => (
            <div
              key={screen.src}
              className={cn(
                // items-start: without it the grid row stretches the phone and
                // overrides its aspect ratio, so the two frames differ in height.
                "flex items-start justify-center border-r border-line-on-ink px-3 sm:px-5",
                i === 1 && "pt-[clamp(3rem,9vw,7.5rem)]"
              )}
            >
              <PhoneFrame
                src={screen.src}
                alt={copy.screens[i]}
                width={screen.width}
                height={screen.height}
                tone="soft"
                sizes="(max-width: 640px) 42vw, 300px"
                className="w-[clamp(8.5rem,26vw,18.75rem)]"
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
