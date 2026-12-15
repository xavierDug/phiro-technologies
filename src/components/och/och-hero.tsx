import Image from "next/image";

import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button-link";
import { OCH_ANCHORS } from "@/content/navigation";
import { fillOchPrices, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/**
 * Says the offer in one centred block: the two brands, the promise, the two
 * actions and the three numbers that matter. The recording of the demo site
 * follows directly below (`OchDemo`), close enough that its top shows on the
 * first screen. Server component; entrances are CSS so the h1 paints before
 * hydration.
 */
export function OchHero({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale);
  const hero = copy.hero;
  const anchors = OCH_ANCHORS[locale];
  const words = hero.title.split(" ");

  return (
    <section aria-labelledby="och-title" className="mx-auto max-w-7xl px-5 pt-12 text-center sm:px-10 sm:pt-18">
      <div
        className="fade-up mx-auto inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.03] py-1.5 pr-4 pl-2 sm:gap-3.5 sm:pr-5"
        style={{ "--delay": "0ms" } as React.CSSProperties}
      >
        <span role="img" aria-label={copy.lockupLabel} className="flex items-center gap-3">
          <Image src="/och-planner-logo.png" alt="" width={340} height={189} priority className="h-7 w-auto" />
          <span aria-hidden="true" className="font-mono text-sm text-faint">
            ×
          </span>
          <span className="flex items-center gap-2">
            <Image src="/PhiroTechnoNoText.png" alt="" width={18} height={18} />
            <span className="font-display text-[0.8125rem] font-semibold tracking-[0.16em]">PHIRO</span>
          </span>
        </span>
        <span aria-hidden="true" className="hidden h-4.5 w-px bg-white/15 sm:block" />
        <span className="hidden font-mono text-xs tracking-[0.12em] text-muted uppercase sm:block">{hero.lockupTag}</span>
      </div>

      <h1
        id="och-title"
        className="mx-auto mt-8 text-[clamp(2.75rem,7.4vw,6.75rem)] leading-[0.94] tracking-[-0.055em] max-sm:text-balance sm:mt-9"
      >
        {words.map((word, i) => (
          <span key={i}>
            <span className="word-mask">
              <span className="word-rise" style={{ "--i": i } as React.CSSProperties}>
                {word}
              </span>
            </span>{" "}
            {i === hero.firstLine - 1 && <br className="hidden sm:inline" />}
          </span>
        ))}
        <span className="word-mask">
          <span className="word-rise" style={{ "--i": words.length } as React.CSSProperties}>
            <span className="accent">{hero.accent}</span>.
          </span>
        </span>
      </h1>

      <p
        className="fade-up mx-auto mt-7 max-w-[36rem] text-lg leading-relaxed text-pretty text-muted sm:mt-8 sm:text-xl"
        style={{ "--delay": "380ms" } as React.CSSProperties}
      >
        {hero.lead}
      </p>

      <div
        className="fade-up mt-9 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row"
        style={{ "--delay": "460ms" } as React.CSSProperties}
      >
        <Magnetic>
          <ButtonLink href={`#${anchors.start}`} icon="down" className="w-full sm:w-auto">
            {hero.primary}
          </ButtonLink>
        </Magnetic>
        <ButtonLink href={`#${anchors.demo}`} variant="outline">
          {hero.secondary}
        </ButtonLink>
      </div>

      <dl
        aria-label={hero.factsLabel}
        className="fade-up mt-7 flex flex-wrap justify-center gap-x-7 gap-y-2 font-mono text-[0.8125rem] text-faint"
        style={{ "--delay": "520ms" } as React.CSSProperties}
      >
        {hero.facts.map((fact) => (
          <div key={fact.label} className="flex gap-1.5">
            <dt>{fact.label}</dt>
            <dd className="font-medium text-ink">{fillOchPrices(fact.value, locale)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
