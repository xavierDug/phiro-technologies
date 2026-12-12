import { Check } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/headline";
import { OFFER_ANCHORS } from "@/content/navigation";
import { fillPrices } from "@/content/offer";
import type { ServicePage } from "@/content/services";
import type { Locale } from "@/lib/seo";

type Quoted = Extract<ServicePage["pricing"], { mode: "quoted" }>;

/**
 * Pricing for work with no fixed package: how the quote works, and the call
 * that starts it. Holds the packages anchor so the hero's "See pricing" lands here.
 */
export function ServiceQuote({ pricing, book, locale }: { pricing: Quoted; book: string; locale: Locale }) {
  const anchors = OFFER_ANCHORS[locale];
  return (
    <section id={anchors.packages} aria-labelledby="quote-title" className="mx-auto max-w-7xl scroll-mt-20 px-5 sm:px-10">
      <div className="grid items-start gap-12 border-t border-line py-20 sm:py-[clamp(5rem,9vw,8rem)] lg:grid-cols-[5fr_6fr] lg:gap-16">
        <SectionHeading
          id="quote-title"
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          accent={pricing.accent}
          description={fillPrices(pricing.description, locale)}
        />
        <Reveal className="rounded-[20px] border border-gold/50 bg-panel p-8 sm:p-10">
          <ul className="space-y-4">
            {pricing.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[1.0625rem] leading-snug">
                <Check aria-hidden="true" strokeWidth={2} className="mt-1 size-4 shrink-0 text-gold" />
                {fillPrices(point, locale)}
              </li>
            ))}
          </ul>
          <ButtonLink href={`#${anchors.book}`} icon="down" className="mt-9 w-full sm:w-auto">
            {book}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
