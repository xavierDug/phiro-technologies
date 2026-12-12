import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { DevelopImage } from "@/components/home/develop-image";
import { ProjectCard } from "@/components/projects/project-card";
import { Headline } from "@/components/ui/headline";
import { mediaSize } from "@/content/media";
import { getProjects, toProjectSummary } from "@/content/projects";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";

const FEATURED = "members";
/** Under the featured case: one store, one product, one local business site. */
const MORE = ["garageops", "och-planner", "soudure-flf"];

/**
 * The work, below the reel: one case study shown large (its screenshot
 * developing on scroll is the page's second moment), then three more as cards.
 * `#work` is the hero's "See work" target.
 */
export function FeaturedProject({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.sections.featured;
  const all = getProjects(locale);
  const project = all.find((p) => p.slug === FEATURED);
  if (!project) return null;
  const more = MORE.flatMap((slug) => all.filter((p) => p.slug === slug));
  const href = localePath(`/projects/${project.slug}`, locale);

  return (
    <section id="work" aria-labelledby="featured-heading" className="mx-auto max-w-7xl scroll-mt-24 px-5 sm:px-10">
      <div className="border-t border-line pt-28 pb-28 sm:pt-36 sm:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div className="min-w-0">
            <p className="eyebrow mb-6">
              {copy.eyebrow} · {dict.sections.projectCategories[project.category]} · {project.year}
            </p>
            <h2 id="featured-heading" className="max-w-[16ch] text-[clamp(2.5rem,5vw,4.5rem)]">
              <Headline title={copy.title} accent={copy.accent} />
            </h2>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-muted">{project.summary}</p>
        </div>

        <Link
          href={href}
          aria-label={`${copy.link}: ${project.name}`}
          className="group relative mt-16 block overflow-hidden rounded-[28px] border border-line bg-panel shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)] sm:mt-20"
        >
          <DevelopImage
            src={project.cover}
            alt={project.title}
            {...mediaSize(project.cover)}
            sizes="(max-width: 1280px) 100vw, 1200px"
            quality={90}
            className="transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.02]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/90 to-transparent"
          />
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 sm:inset-x-10 sm:bottom-9">
            <span className="min-w-0">
              <span className="block font-mono text-xs tracking-[0.14em] text-on-ink-muted uppercase">
                {project.stack.slice(0, 4).join(" · ")}
              </span>
              <span className="mt-2 block font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-none font-medium tracking-[-0.04em] text-on-ink">
                {project.name}
              </span>
            </span>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-on-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-16">
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </span>
          </span>
        </Link>

        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {more.map((p, i) => (
            <ProjectCard key={p.slug} project={toProjectSummary(p)} dict={dict} locale={locale} index={i + 1} />
          ))}
        </div>

        <Link
          href={localePath("/projects", locale)}
          className="group mt-14 inline-flex items-center gap-1.5 text-[0.9375rem] text-muted transition-colors hover:text-ink"
        >
          <span className="link-draw">{dict.sections.work.allProjects}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
