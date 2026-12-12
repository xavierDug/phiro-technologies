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
 * Phiro's site chrome and design system, with OCH Planner's blue and navy on
 * the opening and closing bands. Unlisted (noindex, not in the nav or sitemap).
 * Every section is a server component; the lead form is the only new island.
 */
export function OchOfferView({ locale }: { locale: Locale }) {
  return (
    <div className="och-scope theme-light">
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
