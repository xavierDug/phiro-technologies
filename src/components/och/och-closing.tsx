import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { OCH_ANCHORS } from "@/content/navigation";
import { fillOchPrices, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/**
 * Closes the page in OCH Planner navy with the OCH logo again, so the last
 * thing above Phiro's footer is the brand the visitor arrived trusting.
 */
export function OchClosing({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).closing;

  return (
    <section aria-labelledby="och-closing-title" className="och-band bg-[var(--och-navy)] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-10 px-5 pt-28 pb-20 sm:px-10 sm:pt-32 sm:pb-24">
        <div>
          <Image
            src="/och-planner-logo.png"
            alt="OCH Planner"
            width={340}
            height={189}
            className="mb-10 h-11 w-auto"
          />
          <h2 id="och-closing-title" className="max-w-[11ch] text-[clamp(3rem,6.4vw,6rem)]">
            <Headline title={copy.title} accent={copy.accent} onInk />
          </h2>
        </div>
        <div className="flex flex-col items-start gap-4">
          <ButtonLink href={`#${OCH_ANCHORS[locale].start}`} icon="up-right">
            {copy.cta}
          </ButtonLink>
          <p className="font-mono text-xs text-white/70">{fillOchPrices(copy.note, locale)}</p>
          <p className="font-mono text-xs text-white/70">{copy.builtBy}</p>
        </div>
      </div>
    </section>
  );
}
