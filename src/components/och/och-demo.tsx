import Image from "next/image";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { OCH_ANCHORS } from "@/content/navigation";
import { OCH_DEMO, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/** Gold numbered marker shared by the pins on the screenshot and the list. */
function PinNumber({
  n,
  className,
  style,
}: {
  n: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      style={style}
      className={`flex size-7 shrink-0 items-center justify-center rounded-full bg-gold font-mono text-xs text-ink ${className ?? ""}`}
    >
      {n}
    </span>
  );
}

/**
 * The proof: a real garage site Phiro built, in a browser frame pulled up over
 * the bottom of the blue band. From `sm` up, numbered pins sit on the parts
 * the notes below talk about. On phones the screenshot is cropped to its
 * hero (pins would land off-crop there), and the numbered list carries it.
 */
export function OchDemo({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).demo;

  return (
    <section
      id={OCH_ANCHORS[locale].demo}
      aria-labelledby="och-demo-title"
      className="mx-auto -mt-[clamp(7rem,17vw,14rem)] max-w-7xl px-5 sm:px-10"
    >
      <figure
        className="browser-frame fade-up m-0"
        style={{ "--delay": "450ms" } as React.CSSProperties}
      >
        <div
          aria-hidden="true"
          className="flex h-8 items-center gap-1.5 border-b border-line bg-card px-3 sm:h-10 sm:px-3.5"
        >
          <span className="size-2 rounded-full bg-panel sm:size-2.5" />
          <span className="size-2 rounded-full bg-panel sm:size-2.5" />
          <span className="size-2 rounded-full bg-panel sm:size-2.5" />
          <span className="mx-auto hidden h-6 -translate-x-6 items-center rounded-full bg-paper px-3 font-mono text-[0.6875rem] tracking-[0.06em] text-muted sm:inline-flex">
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
            sizes="(max-width: 1280px) 92vw, 1200px"
            className="block aspect-[4/3] w-full object-cover object-[30%_0%] sm:aspect-auto sm:h-auto"
          />
          <div aria-hidden="true" className="hidden sm:block">
            {OCH_DEMO.pins.map((pin, i) => (
              <PinNumber
                key={i}
                n={i + 1}
                className="absolute shadow-[0_0_0_4px_rgb(245_200_67/0.35)]"
                // Coordinates follow the screenshot, so they are data, not classes.
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              />
            ))}
          </div>
        </div>
      </figure>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow mb-1.5 !text-[0.6875rem] !tracking-[0.18em] !text-faint">{copy.label}</p>
          <h2 id="och-demo-title" className="text-2xl tracking-[-0.03em]">
            {copy.name}
          </h2>
        </div>
        <ButtonLink href={OCH_DEMO.url} variant="outline" size="sm" icon="up-right">
          {copy.browse}
        </ButtonLink>
      </div>

      <RevealGroup as="ol" className="mt-8 grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
        {copy.notes.map((note, i) => (
          <RevealItem
            as="li"
            key={note.title}
            className="flex gap-4 border-b border-line py-6 pr-6 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
          >
            <PinNumber n={i + 1} />
            <div>
              <h3 className="font-sans text-base font-medium tracking-normal">{note.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{note.body}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
