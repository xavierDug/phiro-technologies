import { Hero } from "@/components/home/hero";
import { Statement } from "@/components/home/statement";
import { FeaturedProject } from "@/components/home/featured-project";
import { Packages } from "@/components/home/packages";
import { Founder } from "@/components/home/founder";
import { ProcessSteps } from "@/components/offer/offer-process";
import { ClosingCta } from "@/components/sections/closing-cta";
import { getOffer } from "@/content/offer";
import type { Locale } from "@/lib/seo";

/**
 * The home page composition, shared by `/` and `/fr`. Every section is a
 * server component. Client islands: the hero's marker flip, reel and sonar
 * field, the statement's scroll highlight and the featured screenshot's
 * develop (the page's two moments), plus the magnetic CTAs.
 */
export function HomeView({ locale }: { locale: Locale }) {
  const process = getOffer(locale).process;

  return (
    <>
      <Hero locale={locale} />
      <Statement locale={locale} />
      <FeaturedProject locale={locale} />
      <Packages locale={locale} />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="border-t border-line" />
      </div>
      <ProcessSteps locale={locale} heading={process} description={process.description} steps={process.steps} />
      <Founder locale={locale} />
      <ClosingCta locale={locale} />
    </>
  );
}
