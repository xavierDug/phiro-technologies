import { ArrowUpRight } from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/headline";
import { OCH_ANCHORS } from "@/content/navigation";
import { OCH_PRICES, fillOchPrices, getOchOffer } from "@/content/och-offer";
import { formatPrice } from "@/content/offer";
import { contactDetails } from "@/content/site";
import type { Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * Two fixed tiers, the Custom line (a mailto, never the lead form), and the
 * ongoing terms. Every number on the page before the form is asked for.
 */
export function OchPricing({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).pricing;
  const anchors = OCH_ANCHORS[locale];

  return (
    <section
      id={anchors.pricing}
      aria-labelledby="och-pricing-title"
      className="mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-36"
    >
      <SectionHeading
        id="och-pricing-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        accent={copy.accent}
        description={copy.description}
      />

      <RevealGroup className="mt-16 grid gap-5 md:grid-cols-2">
        {copy.tiers.map((tier) => {
          const featured = Boolean(tier.tag);
          return (
            <RevealItem
              as="article"
              key={tier.id}
              className={cn(
                "flex flex-col rounded-[18px] bg-card p-7 sm:p-10",
                featured ? "border-2 border-[var(--och-blue)]" : "border border-line"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[0.6875rem] font-normal tracking-[0.18em] text-faint uppercase">
                  {tier.name}
                </h3>
                {tier.tag && (
                  <span className="rounded-full bg-[var(--och-blue)] px-3 py-1 font-mono text-[0.6875rem] tracking-[0.14em] text-white uppercase">
                    {tier.tag}
                  </span>
                )}
              </div>
              <p className="mt-5 font-display text-[clamp(2.75rem,5vw,3.75rem)] leading-none font-medium tracking-[-0.03em]">
                {formatPrice(OCH_PRICES[tier.id], locale)}
              </p>
              <p className="mt-3 text-[0.9375rem] text-muted">{tier.blurb}</p>
              <ul className="mt-8 flex-1 border-t border-line text-[0.9375rem]">
                {tier.features.map((feature) => (
                  <li key={feature} className="border-b border-line py-3.5">
                    {feature}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={`#${anchors.start}`}
                variant={featured ? "gold" : "outline"}
                icon={featured ? "down" : undefined}
                className="mt-8 w-full"
              >
                {tier.cta}
              </ButtonLink>
            </RevealItem>
          );
        })}
      </RevealGroup>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-[18px] border border-line px-7 py-7 sm:px-10">
        <div className="min-w-0 flex-[1_1_26rem]">
          <h3 className="text-2xl tracking-[-0.03em]">{copy.custom.title}</h3>
          <p className="mt-2 text-[0.9375rem] text-muted">{copy.custom.body}</p>
        </div>
        <a
          href={`mailto:${contactDetails.email}`}
          className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-line-strong px-5.5 text-sm font-medium transition-colors duration-300 hover:border-ink"
        >
          {copy.custom.cta}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>

      <dl className="mt-16 grid border-t border-ink md:grid-cols-3">
        {copy.terms.map((term) => (
          <div
            key={term.label}
            className="border-b border-line py-7 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
          >
            <dt className="font-mono text-[0.6875rem] tracking-[0.18em] text-faint uppercase">{term.label}</dt>
            <dd className="mt-3">
              <span className="block font-display text-[1.75rem] leading-tight font-medium tracking-[-0.03em]">
                {fillOchPrices(term.value, locale)}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">{term.body}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
