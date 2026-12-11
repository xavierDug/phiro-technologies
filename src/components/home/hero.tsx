import { ButtonLink } from "@/components/ui/button-link";
import { Magnetic } from "@/components/motion/magnetic";
import { MarkerHeadline, type HeadlineCopy } from "@/components/home/marker-headline";
import { WorkReel, type ReelItem } from "@/components/home/work-reel";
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
 * Server component. A dark, full-bleed opening: the headline set huge, with
 * the gold marker that flips it between French and English (the studio's
 * bilingual work, said in one move), then the work itself as a reel. The
 * navbar turns light-on-dark over it (`data-nav-dark`).
 *
 * The real h1 is server text in the page's language; the big set headline is
 * its visual twin. Entrances are CSS so the first paint needs no JavaScript.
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
    <section
      data-nav-dark
      className="relative isolate -mt-[4.5rem] overflow-hidden bg-ink pt-[4.5rem] text-on-ink"
    >
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10" />

      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-10 sm:pt-16">
        <h1 className="sr-only">
          {copy.titleLead} {copy.titleAccent}.
        </h1>
        <MarkerHeadline
          initial={locale}
          copy={{ en: headline("en"), fr: headline("fr") }}
          badge={copy.badge}
          label={copy.flip.label}
          groupLabel={copy.flip.groupLabel}
          names={copy.flip.names}
        >
          <div className="fade-up" style={{ "--delay": "520ms" } as React.CSSProperties}>
            <p className="max-w-[34rem] text-lg leading-relaxed text-on-ink-muted xl:text-base">
              {copy.lead}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row xl:flex-col">
              <Magnetic>
                <ButtonLink
                  href={localePath("/contact", locale)}
                  icon="up-right"
                  className="w-full sm:w-auto xl:w-full"
                >
                  {dict.common.startProject}
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="#work" variant="outline-on-ink" className="xl:w-full">
                {dict.common.seeWork}
              </ButtonLink>
            </div>
            <p className="mt-5 font-mono text-xs text-on-ink-faint">{fillPrices(copy.fact, locale)}</p>
          </div>
        </MarkerHeadline>
      </div>

      <div className="fade-up mt-4 sm:mt-8 xl:mt-10" style={{ "--delay": "680ms" } as React.CSSProperties}>
        <WorkReel items={items} label={copy.reel.label} drag={copy.reel.drag} view={copy.reel.view} />
      </div>
    </section>
  );
}
