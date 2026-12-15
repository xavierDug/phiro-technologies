import { OchLeadForm, type TierOption } from "@/components/och/och-lead-form";
import { Headline } from "@/components/ui/headline";
import { OCH_ANCHORS } from "@/content/navigation";
import { OCH_PRICES, getOchOffer } from "@/content/och-offer";
import { formatPrice } from "@/content/offer";
import { contactDetails } from "@/content/site";
import type { Locale } from "@/lib/seo";

const TALK_LINK = "text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white";

/**
 * The ask, as one panel: the pitch on OCH navy, the form beside it. Phone and
 * email stay in the pitch for people who would rather talk.
 */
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
      className="mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-40"
    >
      <div className="grid overflow-hidden rounded-[28px] border border-line lg:grid-cols-[0.85fr_1.15fr] lg:rounded-[32px]">
        <div className="och-band flex flex-col bg-[var(--och-navy)] px-6 py-12 text-white sm:px-12 sm:py-14 lg:px-14 lg:py-16">
          <p className="eyebrow !text-[#c9d4ea]">{copy.eyebrow}</p>
          <h2 id="och-start-title" className="mt-6 max-w-[11ch] text-[clamp(2.5rem,4.6vw,4.25rem)]">
            <Headline title={copy.title} accent={copy.accent} onInk />
          </h2>
          <p className="mt-6 max-w-[26rem] text-lg leading-relaxed text-[#c9d4ea]">{copy.lead}</p>
          <p className="mt-10 max-w-[26rem] border-t border-white/15 pt-6 leading-relaxed text-[#c9d4ea] lg:mt-auto">
            {copy.talk}{" "}
            <a href={contactDetails.phoneHref} className={TALK_LINK}>
              {contactDetails.phone}
            </a>{" "}
            {copy.or}{" "}
            <a href={`mailto:${contactDetails.email}`} className={`${TALK_LINK} break-all sm:break-normal`}>
              {contactDetails.email}
            </a>
          </p>
        </div>

        <div className="min-w-0 bg-card px-6 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16">
          <OchLeadForm copy={copy.form} tiers={tiers} locale={locale} defaultTier="complete" />
        </div>
      </div>
    </section>
  );
}
