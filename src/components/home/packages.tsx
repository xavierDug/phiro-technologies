import { SectionHeading } from "@/components/ui/headline";
import { PackageCards } from "@/components/offer/offer-packages";
import { fillPrices, getOffer } from "@/content/offer";
import { getDictionary } from "@/content/dictionaries";
import { OFFER_ANCHORS } from "@/content/navigation";
import { servicePath } from "@/content/service-paths";
import { localePath, type Locale } from "@/lib/seo";

/**
 * The three website packages as the service page shows them, with their real
 * prices and features: the cards are the same component, so the home page can
 * never quote something the service page doesn't. Each card books on the
 * service page.
 */
export function Packages({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.packages;
  const offer = getOffer(locale);
  const href = localePath(servicePath("website-design", locale), locale);
  const terms = offer.extras.items
    .slice(0, 1)
    .map((extra) => `${extra.label} ${fillPrices(extra.value, locale)}`)
    .join("");

  return (
    <section aria-labelledby="packages-heading" className="mx-auto max-w-7xl px-5 sm:px-10">
      <div className="border-t border-line py-28 sm:py-36">
        <SectionHeading
          id="packages-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          accent={copy.accent}
          description={copy.description}
          className="mb-16 sm:mb-20"
        />
        <PackageCards locale={locale} bookHref={`${href}#${OFFER_ANCHORS[locale].book}`} />
        {terms && <p className="mt-7 font-mono text-xs text-faint">{terms}</p>}
      </div>
    </section>
  );
}
