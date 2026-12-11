import { ButtonLink } from "@/components/ui/button-link";
import { Magnetic } from "@/components/motion/magnetic";
import { BilingualFlip } from "@/components/home/bilingual-flip";
import { fillPrices } from "@/content/offer";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";

/**
 * Server component. The headline, buttons and screenshot enter with CSS
 * (globals.css), so they paint with the first HTML and the h1 counts as LCP
 * without waiting for JavaScript. The one client island is the FR/EN switch
 * on the screenshot: the OCH Planner store, which we built in both languages.
 */
export function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.sections.hero;
  const words = copy.titleLead.split(" ");

  return (
    <section className="overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-10 sm:pt-[clamp(3rem,6vw,5rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-10">
          <div className="min-w-0 flex-[1_1_34rem]">
            <p className="fade-up mb-8 flex items-center gap-3" style={{ "--delay": "0ms" } as React.CSSProperties}>
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-gold shadow-[0_0_0_4px_rgb(245_200_67/0.25)]" />
              <span className="eyebrow">{copy.badge}</span>
            </p>
            <h1 className="max-w-[13ch] text-[clamp(3rem,6.6vw,6.25rem)] leading-[0.98] tracking-[-0.045em]">
              {words.map((word, i) => (
                <span key={i}>
                  <span className="word-mask">
                    <span className="word-rise" style={{ "--i": i } as React.CSSProperties}>
                      {word}
                    </span>
                  </span>{" "}
                </span>
              ))}
              <span className="word-mask">
                <span className="word-rise" style={{ "--i": words.length } as React.CSSProperties}>
                  <span className="accent accent-draw">{copy.titleAccent}</span>.
                </span>
              </span>
            </h1>
          </div>

          <div className="fade-up min-w-0 flex-[0_1_25rem]" style={{ "--delay": "420ms" } as React.CSSProperties}>
            <p className="text-lg leading-relaxed text-muted">{copy.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <ButtonLink href={localePath("/contact", locale)} icon="up-right" className="w-full sm:w-auto">
                  {dict.common.startProject}
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="#work" variant="outline">
                {dict.common.seeWork}
              </ButtonLink>
            </div>
            <p className="mt-6 font-mono text-xs text-faint">{fillPrices(copy.fact, locale)}</p>
          </div>
        </div>
      </div>

      <div
        className="fade-up mx-auto mt-14 max-w-7xl px-5 sm:mt-16 sm:px-10"
        style={{ "--delay": "560ms" } as React.CSSProperties}
      >
        <div className="max-h-[clamp(300px,44vw,600px)] overflow-hidden rounded-t-xl">
          <BilingualFlip
            initial={locale}
            label={copy.flip.label}
            groupLabel={copy.flip.groupLabel}
            names={copy.flip.names}
            shots={{
              fr: { src: "/work/hero-och-fr.webp", alt: copy.flip.alt.fr, url: "ochplanner.com" },
              en: { src: "/work/hero-och-en.webp", alt: copy.flip.alt.en, url: "ochplanner.com/en" },
            }}
          />
        </div>
      </div>
    </section>
  );
}
