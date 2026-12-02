import Image from "next/image";

import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button-link";
import { OCH_ANCHORS } from "@/content/navigation";
import { fillOchPrices, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/**
 * Opens the page in OCH Planner blue with the OCH logo next to Phiro's mark,
 * so a garage owner recognises the brand before reading a word. The band's
 * bottom padding leaves room for the demo frame, which `OchDemo` pulls up over
 * the edge. Server component; entrances are CSS so the h1 paints before
 * hydration.
 */
export function OchHero({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale);
  const hero = copy.hero;
  const anchors = OCH_ANCHORS[locale];
  const words = hero.title.split(" ");

  return (
    <section
      aria-labelledby="och-title"
      className="och-band bg-[var(--och-blue)] pb-[clamp(9rem,21vw,17rem)] text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div
          aria-label={copy.lockupLabel}
          role="img"
          className="fade-up flex items-center gap-4 border-b border-white/15 py-5 sm:gap-5"
          style={{ "--delay": "0ms" } as React.CSSProperties}
        >
          <Image
            src="/och-planner-logo.png"
            alt=""
            width={340}
            height={189}
            priority
            className="h-10 w-auto sm:h-12"
          />
          <span aria-hidden="true" className="h-7 w-px bg-white/30" />
          <span className="flex items-center gap-2">
            <Image src="/PhiroTechnoNoText.png" alt="" width={22} height={22} />
            <span className="font-display text-sm font-semibold tracking-[0.16em]">PHIRO</span>
          </span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-12 pt-14 sm:pt-[clamp(4rem,7vw,5.5rem)]">
          <div className="min-w-0 flex-[999_1_38rem]">
            <p
              className="fade-up mb-7 flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-white/80 uppercase"
              style={{ "--delay": "60ms" } as React.CSSProperties}
            >
              <span aria-hidden="true" className="size-2 bg-gold" />
              {hero.eyebrow}
            </p>

            <h1
              id="och-title"
              className="max-w-[14ch] text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.045em]"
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
                  <span className="accent-on-ink">{hero.accent}</span>.
                </span>
              </span>
            </h1>

            <p
              className="fade-up mt-8 max-w-[34rem] text-lg leading-relaxed text-white/85"
              style={{ "--delay": "200ms" } as React.CSSProperties}
            >
              {hero.lead}
            </p>

            <div
              className="fade-up mt-10 flex flex-col gap-3 sm:flex-row"
              style={{ "--delay": "300ms" } as React.CSSProperties}
            >
              <Magnetic>
                <ButtonLink href={`#${anchors.start}`} icon="down" className="w-full sm:w-auto">
                  {hero.primary}
                </ButtonLink>
              </Magnetic>
              <ButtonLink
                href={`#${anchors.demo}`}
                variant="outline-on-ink"
                className="border-white/40 text-white hover:border-white"
              >
                {hero.secondary}
              </ButtonLink>
            </div>
          </div>

          <dl
            aria-label={hero.factsLabel}
            className="fade-up w-full max-w-xs flex-[1_1_16rem] border-t border-white/30"
            style={{ "--delay": "400ms" } as React.CSSProperties}
          >
            {hero.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-4 border-b border-white/15 py-4.5"
              >
                <dt className="font-mono text-[0.6875rem] tracking-[0.18em] text-white/75 uppercase">
                  {fact.label}
                </dt>
                <dd className="font-display text-[2rem] leading-none font-medium tracking-[-0.03em]">
                  {fillOchPrices(fact.value, locale)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
