import Image from "next/image";
import Link from "next/link";

import { DevelopImage } from "@/components/home/develop-image";
import { PageHero } from "@/components/sections/page-hero";
import { ClosingCta } from "@/components/sections/closing-cta";
import { ButtonLink } from "@/components/ui/button-link";
import { Headline, SectionHeading } from "@/components/ui/headline";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { getProjects } from "@/content/projects";
import { contactDetails, getSiteContent, stack } from "@/content/site";
import { getDictionary } from "@/content/dictionaries";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { localePath, type Locale } from "@/lib/seo";

/**
 * About: the founder's photo develops as it scrolls in (the page's moment),
 * the belief on the one light band, the years as rows that light gold on
 * hover with the work shipped in each, then the tools set large.
 */
export function AboutView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const page = dict.sections.pages.about;
  const copy = dict.sections.about;
  const categories = dict.sections.projectCategories;
  const { values, journey } = getSiteContent(locale);
  const projects = getProjects(locale);

  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema(
            [
              { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
              { name: page.eyebrow, path: "/about" },
            ],
            locale
          )
        )}
      />

      <PageHero eyebrow={page.eyebrow} title={page.title} accent={page.accent} description={page.description} sonar />

      {/* Founder */}
      <section aria-labelledby="team-heading" className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="grid items-end gap-14 border-t border-line py-28 sm:py-40 md:grid-cols-2 md:gap-20">
          <DevelopImage
            src="/XavierDugal.jpg"
            alt={copy.team.imageAlt}
            width={980}
            height={2000}
            sizes="(max-width: 767px) calc(100vw - 2.5rem), 600px"
            className="aspect-[4/5] rounded-[28px] bg-night-high"
            imgClassName="h-full object-cover object-[50%_19%]"
          />
          <div className="md:pb-6">
            <p className="eyebrow mb-6">{copy.team.eyebrow}</p>
            <h2 id="team-heading" className="max-w-[14ch] text-[clamp(2.5rem,4.6vw,4.25rem)]">
              <Headline title={copy.team.title} accent={copy.team.accent} />
            </h2>
            <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-muted">{copy.team.description}</p>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
              <div>
                <p className="font-display text-xl font-medium tracking-[-0.02em]">{copy.team.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {copy.team.role} · {contactDetails.locality}
                </p>
              </div>
              <ButtonLink href={`mailto:${contactDetails.email}`} variant="outline" size="sm">
                {dict.sections.cta.emailUs}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Belief, on the light band */}
      <section aria-labelledby="values-heading" className="theme-light py-28 sm:py-48">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <p className="eyebrow mb-8">{copy.values.eyebrow}</p>
          <h2 id="values-heading" className="max-w-[15ch] text-[clamp(2.75rem,6vw,5.5rem)] leading-[1] tracking-[-0.05em]">
            <Headline title={copy.values.title} accent={copy.values.accent} />
          </h2>
          <p className="mt-10 max-w-2xl text-xl leading-relaxed text-muted">{copy.values.description}</p>
          <RevealGroup className="mt-20 grid border-t border-line-strong md:grid-cols-2 md:gap-x-14">
            {values.map((value) => (
              <RevealItem key={value.title} className="border-b border-line-strong py-8">
                <h3 className="mb-2.5 text-2xl tracking-[-0.02em]">{value.title}</h3>
                <p className="leading-relaxed text-muted">{value.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* The years, with what shipped in each */}
      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-10 sm:py-40">
        <SectionHeading
          eyebrow={copy.journey.eyebrow}
          title={copy.journey.title}
          accent={copy.journey.accent}
          description={copy.journey.description}
          className="mb-16 sm:mb-20"
        />
        <ol className="border-b border-line">
          {journey.map((entry) => {
            const shipped = projects.filter((p) => p.year === entry.year);
            return (
              <li
                key={entry.year}
                className="group grid gap-6 border-t border-line py-12 lg:grid-cols-[16rem_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10"
              >
                <p className="font-display text-[clamp(4rem,7vw,6rem)] leading-[0.9] font-medium tracking-[-0.06em] text-ink/25 transition-colors duration-500 group-hover:text-gold">
                  {entry.year}
                </p>
                <div>
                  <h3 className="text-2xl tracking-[-0.025em]">{entry.title}</h3>
                  <p className="mt-3 max-w-[30rem] leading-relaxed text-muted">{entry.description}</p>
                </div>
                {shipped.length > 0 && (
                  <ul className="grid gap-5">
                    {shipped.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={localePath(`/projects/${project.slug}`, locale)}
                          className="group/p grid grid-cols-[8.5rem_minmax(0,1fr)] items-center gap-5"
                        >
                          <span className="relative aspect-[4/3] overflow-hidden rounded-[14px] border border-line bg-night-high">
                            <Image
                              src={project.cover}
                              alt=""
                              fill
                              sizes="136px"
                              className={
                                project.coverStyle === "mark"
                                  ? "object-contain p-[18%]"
                                  : "object-cover object-top transition-transform duration-700 ease-[var(--ease-expo)] group-hover/p:scale-[1.06]"
                              }
                            />
                          </span>
                          <span>
                            <span className="block font-display text-[1.375rem] font-medium tracking-[-0.03em] decoration-1 underline-offset-4 group-hover/p:underline">
                              {project.name}
                            </span>
                            <span className="eyebrow mt-1.5 block">{categories[project.category]}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Stack */}
      <section aria-labelledby="stack-heading" className="mx-auto max-w-7xl px-5 pb-32 sm:px-10 sm:pb-40">
        <div className="border-t border-line pt-20 sm:pt-28">
          <h2 id="stack-heading" className="eyebrow mb-10">
            {copy.stack.eyebrow}
          </h2>
          <ul className="flex max-w-[60rem] flex-wrap items-baseline font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.15] font-medium tracking-[-0.045em]">
            {stack.map((tool, i) => (
              <li key={tool} className="text-ink/30 transition-colors duration-300 hover:text-ink">
                {tool}
                {i < stack.length - 1 && (
                  <span aria-hidden="true" className="px-[0.2em] font-serif font-normal text-gold italic">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta locale={locale} />
    </>
  );
}
