import Image from "next/image";

import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button-link";
import { OCH_ANCHORS } from "@/content/navigation";
import { fillOchPrices, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/**
 * Says the offer in one centred block: the two brands, the promise, the two
 * actions and the three numbers that matter. The real demo site follows
 * directly below (`OchDemo`), so the hero has no picture of its own. Server
 * component; entrances are CSS so the h1 paints before hydration.
 */
export function OchHero({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale);
  const hero = copy.hero;
  const anchors = OCH_ANCHORS[locale];
  const words = hero.title.split(" ");

  return (
    <section aria-labelledby="och-title" className="mx-auto max-w-7xl px-5 pt-14 text-center sm:px-10 sm:pt-24">
      <div
        role="img"
        aria-label={copy.lockupLabel}
        className="fade-up mx-auto inline-flex items-center gap-4 rounded-full border border-line bg-white/[0.03] py-2 pr-5 pl-3"
        style={{ "--delay": "0ms" } as React.CSSProperties}
      >
        <Image src="/och-planner-logo.png" alt="" width={340} height={189} priority className="h-7 w-auto sm:h-8" />
        <span aria-hidden="true" className="font-mono text-sm text-faint">
          ×
        </span>
        <span className="flex items-center gap-2">
          <Image src="/PhiroTechnoNoText.png" alt="" width={20} height={20} />
          <span className="font-display text-[0.8125rem] font-semibold tracking-[0.16em]">PHIRO</span>
        </span>
      </div>

      <p
        className="fade-up eyebrow mt-8 flex items-center justify-center gap-3"
        style={{ "--delay": "60ms" } as React.CSSProperties}
      >
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-gold shadow-[0_0_0_4px_rgb(245_200_67/0.22)]" />
        {hero.eyebrow}
      </p>

      <h1
        id="och-title"
        className="mx-auto mt-6 max-w-[13ch] text-[clamp(2.875rem,8.4vw,7.25rem)] leading-[0.94] tracking-[-0.05em] text-balance"
      >
        {words.map((word, i) => (
          <span key={i}>
            <span className="word-mask">
              <span className="word-rise" style={{ "--i": i } as React.CSSProperties}>
                {word}
              </span>
            </span>{" "}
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
