import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { DevelopImage } from "@/components/home/develop-image";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { Headline } from "@/components/ui/headline";
import { getProjectFor } from "@/content/projects";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";

const SLUG = "garageops";

/** One case study shown large. Its screenshot developing on scroll is the page's second moment. */
export function FeaturedProject({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.sections.featured;
  const project = getProjectFor(SLUG, locale);
  if (!project) return null;

  return (
    <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-5 pb-28 sm:px-10 sm:pb-36">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
        <div className="min-w-0">
          <p className="eyebrow mb-6">
            {copy.eyebrow} · {project.name}
          </p>
          <h2 id="featured-heading" className="max-w-[16ch] text-[clamp(2.5rem,4.6vw,4rem)]">
            <Headline title={copy.title} accent={copy.accent} />
          </h2>
        </div>
        <div className="min-w-0">
          <p className="text-lg leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
            <p className="eyebrow">
              {project.client} · {project.year}
            </p>
            <Link
              href={localePath(`/projects/${project.slug}`, locale)}
              className="group inline-flex items-center gap-1.5 text-sm font-medium"
            >
              <span className="link-draw">{copy.link}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
      <BrowserFrame className="mt-14">
        <DevelopImage
          src={project.cover}
          alt={project.title}
          width={1600}
          height={800}
          sizes="(max-width: 1280px) 100vw, 1200px"
        />
      </BrowserFrame>
    </section>
  );
}
