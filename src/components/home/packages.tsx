import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/ui/headline";
import { OFFER_PRICES, fillPrices, formatPrice, getOffer } from "@/content/offer";
import { getDictionary } from "@/content/dictionaries";
import { servicePath } from "@/content/service-paths";
import { localePath, type Locale } from "@/lib/seo";

/**
 * The three website packages as ruled rows, with their real prices. Names,
 * blurbs, delivery times and prices all come from the offer content, so the
 * home page can never quote something the service page doesn't.
 */
export function Packages({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.packages;
  const offer = getOffer(locale);
  const href = localePath(servicePath("website-design", locale), locale);
  const monthly = [
    ...offer.plans.items.map((plan) => `${plan.name} ${formatPrice(OFFER_PRICES[plan.priceKey], locale)} ${offer.plans.perMonth}`),
    ...offer.extras.items.slice(0, 1).map((extra) => `${extra.label} ${fillPrices(extra.value, locale)}`),
  ].join(" · ");

  return (
    <section aria-labelledby="packages-heading" className="mx-auto max-w-7xl px-5 pb-28 sm:px-10 sm:pb-36">
      <SectionHeading
        id="packages-heading"
        eyebrow={copy.eyebrow}
        title={copy.title}
        accent={copy.accent}
        description={copy.description}
      />
      <ol className="mt-14 border-t border-line-strong">
        {offer.packages.items.map((item, i) => (
          <li key={item.id}>
            <Link
              href={href}
              className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-2 border-b border-line py-7 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.6fr)_9rem_1.5rem] md:py-8"
            >
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-medium tracking-[-0.04em]">
                <span className="link-draw">{item.name}</span>
              </span>
              <span className="col-span-full text-[0.9375rem] leading-relaxed text-muted md:col-span-1 md:col-start-3 md:row-start-1">
                {item.blurb} {item.delivery}
              </span>
              <span className="col-start-3 row-start-1 text-right font-display text-xl font-medium tracking-[-0.02em] tabular-nums md:col-start-4">
                {item.priceKey ? formatPrice(OFFER_PRICES[item.priceKey], locale) : offer.packages.quoted}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="hidden size-4 self-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:block"
              />
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4">
        <p className="font-mono text-xs text-faint">{monthly}</p>
        <Link href={href} className="group inline-flex items-center gap-1.5 text-sm font-medium">
          <span className="link-draw">{copy.link}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
