import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { OCH_ANCHORS } from "@/content/navigation";
import { OCH_DEMO, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * Where each note card hangs on wide screens, in the order of `demo.notes`:
 * call and open-now on the right, the stars and the headline on the left. The
 * cards cover only the screenshot's empty margins (its content runs from 24%
 * to 78% of the width). Below `xl` they sit in a grid under the frame.
 */
const CARD_PLACE = [
  "xl:right-0 xl:top-[58%]",
  "xl:right-0 xl:top-[22%]",
  "xl:left-0 xl:top-[64%]",
  "xl:left-0 xl:top-[16%]",
] as const;

/**
 * The proof: the real demo garage site Phiro built, whole, in a browser frame
 * straight under the hero. Numbered pins sit on the corners of the parts the
 * four notes describe; on wide screens the notes are cards pinned beside the
 * frame, and hovering one lights its pin (CSS `:has`, no JavaScript).
 */
export function OchDemo({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).demo;

  return (
    <section
      id={OCH_ANCHORS[locale].demo}
      aria-labelledby="och-demo-title"
      className="mx-auto max-w-7xl px-5 pt-16 sm:px-10 sm:pt-24"
    >
      <div className="och-stage fade-up relative" style={{ "--delay": "620ms" } as React.CSSProperties}>
        <figure className="m-0 overflow-hidden rounded-[14px] border border-white/10 bg-night-raised shadow-[0_60px_120px_-50px_rgb(0_0_0/0.9),0_0_0_8px_rgb(255_255_255/0.025)] xl:mx-auto xl:max-w-[68rem]">
          <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-white/[0.06] bg-[#121a29] px-3 sm:h-10 sm:px-4">
            <span className="size-2 rounded-full bg-white/15 sm:size-2.5" />
            <span className="size-2 rounded-full bg-white/15 sm:size-2.5" />
            <span className="size-2 rounded-full bg-white/15 sm:size-2.5" />
            <span className="mx-auto hidden h-6 -translate-x-6 items-center rounded-full bg-white/[0.06] px-3 font-mono text-[0.6875rem] tracking-[0.06em] text-faint sm:inline-flex">
              {OCH_DEMO.displayUrl}
            </span>
          </div>
          <div className="relative">
            <Image
              src={OCH_DEMO.image}
              alt={copy.alt}
              width={OCH_DEMO.width}
              height={OCH_DEMO.height}
              priority
              sizes="(max-width: 1280px) 92vw, 1088px"
              className="block h-auto w-full"
            />
            <div aria-hidden="true">
              {OCH_DEMO.pins.map((pin, i) => (
                <span
                  key={i}
                  data-k={i + 1}
                  className="och-pin absolute -mt-2.5 -ml-2.5 grid size-5 place-items-center rounded-full bg-gold font-mono text-[0.625rem] text-on-gold shadow-[0_0_0_4px_rgb(245_200_67/0.25)] sm:-mt-3.5 sm:-ml-3.5 sm:size-7 sm:text-xs sm:shadow-[0_0_0_6px_rgb(245_200_67/0.22)]"
                  // Coordinates follow the screenshot, so they are data, not classes.
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                >
                  {i + 1}
                </span>
              ))}
            </div>
          </div>
        </figure>

        <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:mt-0 xl:block">
          {copy.notes.map((note, i) => (
            <li
              key={note.title}
              data-k={i + 1}
              className={cn(
                "och-co flex gap-4 rounded-2xl border border-white/12 bg-card/95 p-5 transition-[transform,border-color] duration-300 ease-[var(--ease-expo)] hover:-translate-y-0.5 hover:border-gold/60 xl:absolute xl:w-[17rem] xl:flex-col xl:gap-2.5 xl:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] xl:backdrop-blur-md",
                CARD_PLACE[i]
              )}
            >
              <span className="font-mono text-xs leading-6 text-gold xl:leading-none">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-display text-lg leading-snug font-medium tracking-[-0.02em]">{note.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{note.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 xl:mx-auto xl:max-w-[68rem]">
        <div>
          <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-faint uppercase">{copy.label}</p>
          <h2 id="och-demo-title" className="mt-1.5 text-2xl tracking-[-0.03em]">
            {copy.name}
          </h2>
        </div>
        <ButtonLink href={OCH_DEMO.url} variant="outline" size="sm" icon="up-right">
          {copy.browse}
        </ButtonLink>
      </div>
    </section>
  );
}
