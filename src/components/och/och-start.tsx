import { OchLeadForm, type TierOption } from "@/components/och/och-lead-form";
import { Headline } from "@/components/ui/headline";
import { OCH_ANCHORS } from "@/content/navigation";
import { OCH_PRICES, getOchOffer } from "@/content/och-offer";
import { formatPrice } from "@/content/offer";
import { contactDetails } from "@/content/site";
import type { Locale } from "@/lib/seo";

/** The ask: a short lead form, with phone and email beside it for people who'd rather talk. */
export function OchStart({ locale }: { locale: Locale }) {
  const offer = getOchOffer(locale);
  const copy = offer.start;
  const tiers: TierOption[] = offer.pricing.tiers.map((tier) => ({
    id: tier.id,
    name: tier.name,
    price: formatPrice(OCH_PRICES[tier.id], locale),
    blurb: tier.blurb,
  }));

  return (
    <section
      id={OCH_ANCHORS[locale].start}
      aria-labelledby="och-start-title"
      className="mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-36"
    >
      <div className="grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-6">{copy.eyebrow}</p>
          <h2 id="och-start-title" className="max-w-[11ch] text-[clamp(2.5rem,5vw,4.5rem)]">
            <Headline title={copy.title} accent={copy.accent} />
          </h2>
          <p className="mt-7 max-w-[26rem] text-lg leading-relaxed text-muted">{copy.lead}</p>
          <p className="mt-10 max-w-[26rem] border-t border-line pt-5 text-sm leading-relaxed text-muted">
            {copy.talk}{" "}
            <a href={contactDetails.phoneHref} className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink">
              {contactDetails.phone}
            </a>{" "}
            {copy.or}{" "}
            <a href={`mailto:${contactDetails.email}`} className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink">
              {contactDetails.email}
            </a>
          </p>
        </div>

        <OchLeadForm copy={copy.form} tiers={tiers} locale={locale} defaultTier="complete" />
      </div>
    </section>
  );
}
