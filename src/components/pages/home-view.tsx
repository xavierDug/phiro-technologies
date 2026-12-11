import { Hero } from "@/components/home/hero";
import { Statement } from "@/components/home/statement";
import { FeaturedProject } from "@/components/home/featured-project";
import { RecentWork } from "@/components/home/recent-work";
import { Packages } from "@/components/home/packages";
import { Founder } from "@/components/home/founder";
import { ClosingCta } from "@/components/sections/closing-cta";
import type { Locale } from "@/lib/seo";

/**
 * The home page composition, shared by `/` and `/fr`. Every section is a
 * server component. Client islands: the FR/EN switch in the hero, the
 * statement's scroll highlight and the featured screenshot's develop
 * (the page's two moments), plus the magnetic CTAs.
 */
export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <Statement locale={locale} />
      <FeaturedProject locale={locale} />
      <RecentWork locale={locale} />
      <Packages locale={locale} />
      <Founder locale={locale} />
      <ClosingCta locale={locale} />
    </>
  );
}
