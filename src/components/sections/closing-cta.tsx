import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { SonarGrid } from "@/components/ui/sonar-grid";
import { Magnetic } from "@/components/motion/magnetic";
import { contactDetails } from "@/content/site";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";

/**
 * The closing call to action on every page except Contact: an enclosed,
 * rounded panel with the sonar field top right, the one place below a hero
 * where a background is allowed. Kept apart from Footer so a page can leave
 * it out.
 */
export function ClosingCta({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.sections.cta;

  return (
    <section aria-labelledby="closing-cta" className="mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-32">
      <div className="relative isolate overflow-hidden rounded-[32px] border border-line bg-panel px-6 pt-20 pb-14 sm:px-12 sm:pt-24 lg:px-20 lg:pt-28 lg:pb-22">
        <SonarGrid variant="panel" area={[0.6, 0.1, 0.95, 0.55]} />
        <p className="eyebrow mb-8">{copy.eyebrow}</p>
        <div className="flex flex-wrap items-end justify-between gap-10">
          <h2 id="closing-cta" className="max-w-[11ch] text-[clamp(3rem,6.4vw,6rem)]">
            <Headline title={copy.title} accent={copy.accent} punctuation="?" />
          </h2>
          <div className="max-w-md">
            <p className="mb-8 text-lg leading-relaxed text-muted">{copy.description}</p>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <ButtonLink href={localePath("/contact", locale)} icon="up-right">
                  {dict.common.startProject}
                </ButtonLink>
              </Magnetic>
              <ButtonLink href={`mailto:${contactDetails.email}`} variant="outline">
                {copy.emailUs}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
