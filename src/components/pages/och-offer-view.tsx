import "@/components/och/och-partner.css";

import { OchClosing } from "@/components/och/och-closing";
import { OchDemo } from "@/components/och/och-demo";
import { OchFaq } from "@/components/och/och-faq";
import { OchHero } from "@/components/och/och-hero";
import { OchMobile } from "@/components/och/och-mobile";
import { OchPricing } from "@/components/och/och-pricing";
import { OchProcess } from "@/components/och/och-process";
import { OchStart } from "@/components/och/och-start";
import type { Locale } from "@/lib/seo";

/**
 * The OCH Planner partner page, shared by `/och-planner` and `/fr/och-planner`.
 * Phiro's dark design system on a navy-tinted ground, with OCH Planner's blue
 * for the full-width phone band and its navy for the form and the close.
 * Unlisted (noindex, not in the nav or sitemap). Sections are server
 * components; the demo player, the steps and the lead form are the only
 * islands.
 */
export function OchOfferView({ locale }: { locale: Locale }) {
  return (
    <div className="och-scope">
      <OchHero locale={locale} />
      <OchDemo locale={locale} />
      <OchMobile locale={locale} />
      <OchPricing locale={locale} />
      <OchProcess locale={locale} />
      <OchStart locale={locale} />
      <OchFaq locale={locale} />
      <OchClosing locale={locale} />
    </div>
  );
}
