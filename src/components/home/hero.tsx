import { ButtonLink } from "@/components/ui/button-link";
import { Magnetic } from "@/components/motion/magnetic";
import { HeroHeadline, type HeadlineCopy } from "@/components/home/hero-headline";
import { WorkReel, type ReelItem } from "@/components/home/work-reel";
import { SonarGrid } from "@/components/ui/sonar-grid";
import { fillPrices } from "@/content/offer";
import { getProjects } from "@/content/projects";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";

/** Reel order: the websites lead, the software follows. */
const REEL = ["och-planner", "coach-fitness", "garageops", "soudure-flf", "members", "cn-mustang"];

function headline(locale: Locale): HeadlineCopy {
  const hero = getDictionary(locale).sections.hero;
  return { ...hero.display, accent: hero.titleAccent };
}

/**
 * Server component. A dark, full-bleed opening: the headline set huge in the
 * page's language (it is the h1), then the work itself as a reel. The sonar
 * field sits behind it, kept off the headline side. Entrances are CSS so the
 * first paint needs no JavaScript.
 */
export function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.sections.hero;
  const categories = dict.sections.projectCategories;
  const all = getProjects(locale);
  const items: ReelItem[] = REEL.flatMap((slug) => all.filter((p) => p.slug === slug)).map((p) => ({
    href: localePath(`/projects/${p.slug}`, locale),
    name: p.name,
    meta: `${categories[p.category]} · ${p.year}`,
    cover: p.cover,
    alt: p.title,
  }));

  return (
    <section className="relative isolate -mt-[4.5rem] overflow-hidden pt-[4.5rem]">
      <SonarGrid area={[0.62, 0.1, 0.95, 0.32]} />

      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-10 sm:pt-16">
        <HeroHeadline copy={headline(locale)} badge={copy.badge}>
          <div
            className="fade-up flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
            style={{ "--delay": "520ms" } as React.CSSProperties}
          >
            <p className="max-w-[36rem] text-lg leading-relaxed text-pretty text-on-ink-muted sm:text-xl">{copy.lead}</p>
            <div className="shrink-0">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Magnetic>
                  <ButtonLink href={localePath("/contact", locale)} icon="up-right" className="w-full sm:w-auto">
                    {dict.common.startProject}
                  </ButtonLink>
                </Magnetic>
                <ButtonLink href="#work" variant="outline-on-ink">
                  {dict.common.seeWork}
                </ButtonLink>
              </div>
              <p className="mt-4 font-mono text-xs text-on-ink-faint">{fillPrices(copy.fact, locale)}</p>
            </div>
          </div>
        </HeroHeadline>
      </div>

      <div className="fade-up mt-4 sm:mt-8 xl:mt-10" style={{ "--delay": "680ms" } as React.CSSProperties}>
        <WorkReel items={items} label={copy.reel.label} drag={copy.reel.drag} view={copy.reel.view} />
      </div>
    </section>
  );
}
