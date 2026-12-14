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
 * Two fixed packages side by side, a wide Custom row under them (a mailto,
 * never the lead form), then the ongoing terms. Every number on the page is
 * here before the form asks for anything.
 */
export function OchPricing({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).pricing;
  const anchors = OCH_ANCHORS[locale];

  return (
    <section
      id={anchors.pricing}
      aria-labelledby="och-pricing-title"
      className="mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-40"
    >
      <SectionHeading
        id="och-pricing-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        accent={copy.accent}
        description={copy.description}
      />

      <RevealGroup className="mt-14 grid gap-4 sm:mt-18 md:grid-cols-2">
        {copy.tiers.map((tier) => {
          const featured = Boolean(tier.tag);
          return (
            <RevealItem
              as="article"
              key={tier.id}
              className={cn(
                "flex min-w-0 flex-col rounded-3xl border bg-card p-6 sm:p-10",
                featured ? "border-[#4d8dff]/60 shadow-[0_0_0_1px_rgb(77_141_255/0.25)]" : "border-line"
              )}
            >
              <div className="flex min-h-7 items-center justify-between gap-3">
                <h3 className="font-mono text-[0.6875rem] font-normal tracking-[0.18em] text-faint uppercase">
                  {tier.name}
                </h3>
                {tier.tag && (
                  <span className="rounded-full bg-[var(--och-blue)] px-3 py-1.5 font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-white uppercase">
                    {tier.tag}
                  </span>
                )}
              </div>
              <p className="mt-7 font-display text-[clamp(3.25rem,6vw,4.75rem)] leading-[0.9] font-medium tracking-[-0.05em]">
                {formatPrice(OCH_PRICES[tier.id], locale)}
              </p>
              <p className="mt-4 text-[0.9375rem] text-muted">{tier.blurb}</p>
              <ul className="mt-8 grid flex-1 content-start gap-3.5 text-[0.9375rem] leading-snug">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-[var(--och-sky)]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={`#${anchors.start}`}
                variant={featured ? "gold" : "outline"}
                icon={featured ? "down" : undefined}
                // Long French labels wrap on a 320px phone instead of pushing the card wide.
                className="mt-10 h-auto min-h-13 w-full py-3 text-center whitespace-normal"
              >
                {tier.cta}
              </ButtonLink>
            </RevealItem>
          );
        })}
      </RevealGroup>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-3xl border border-line bg-white/[0.02] px-7 py-7 sm:px-10">
        <div className="min-w-0 flex-[1_1_26rem]">
          <h3 className="text-xl tracking-[-0.02em] sm:text-2xl">{copy.custom.title}</h3>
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

      <dl className="mt-16 grid gap-x-10 md:grid-cols-3">
        {copy.terms.map((term) => (
          <div key={term.label} className="border-t border-line py-6 md:pb-0">
            <dt className="font-mono text-[0.6875rem] tracking-[0.18em] text-faint uppercase">{term.label}</dt>
            <dd className="mt-3">
              <span className="block font-display text-[1.625rem] leading-tight font-medium tracking-[-0.03em]">
                {fillOchPrices(term.value, locale)}
              </span>
              <span className="mt-2 block text-[0.9375rem] leading-relaxed text-muted">{term.body}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
