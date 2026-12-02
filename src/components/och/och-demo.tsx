import Image from "next/image";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { OCH_ANCHORS } from "@/content/navigation";
import { OCH_DEMO, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/**
 * The proof: a real garage site Phiro built, in a browser frame pulled up over
 * the bottom of the blue band, then four ruled notes on why it works.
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
        <Image
          src={OCH_DEMO.image}
          alt={copy.alt}
          width={OCH_DEMO.width}
          height={OCH_DEMO.height}
          priority
          sizes="(max-width: 1280px) 92vw, 1200px"
          className="block h-auto w-full"
        />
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

      <RevealGroup
        as="ol"
        className="mt-8 grid border-y border-line sm:grid-cols-2 lg:grid-cols-4"
      >
        {copy.notes.map((note, i) => (
          <RevealItem
            as="li"
            key={note.title}
            className="border-b border-line py-7 pr-6 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
          >
            <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-faint">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-sans text-base font-medium tracking-normal">{note.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{note.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
