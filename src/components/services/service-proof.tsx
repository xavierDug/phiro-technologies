import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { getDictionary } from "@/content/dictionaries";
import { getProjects } from "@/content/projects";
import { localePath, type Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * Proof is a link to a real case study, never a claim about one: cover, name,
 * the case study's own summary, and the way in.
 */
export function ServiceProof({
  title,
  slugs,
  cta,
  locale,
}: {
  title: string;
  slugs: string[];
  cta: string;
  locale: Locale;
}) {
  const categories = getDictionary(locale).sections.projectCategories;
  const all = getProjects(locale);
  const projects = slugs.map((slug) => all.find((p) => p.slug === slug)).filter((p) => p !== undefined);

  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="proof-title" className="mx-auto max-w-7xl px-5 sm:px-10">
      <div className="border-t border-line py-20 sm:py-[clamp(5rem,8vw,7rem)]">
        <h2 id="proof-title" className="mb-12 max-w-[20ch] text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.04em]">
          {title}
        </h2>
        <RevealGroup as="ul" className={cn("grid gap-x-6 gap-y-12", projects.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2")}>
          {projects.map((project) => (
            <RevealItem as="li" key={project.slug}>
              <Link href={localePath(`/projects/${project.slug}`, locale)} className="group block">
                {project.coverStyle === "mark" ? (
                  <div className="grid aspect-[16/10] place-items-center overflow-hidden rounded-[14px] border border-line bg-card transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-1">
                    <Image src={project.cover} alt="" width={240} height={240} className="h-1/2 w-auto object-contain" />
                  </div>
                ) : (
                  <BrowserFrame className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-1">
                    <Image
                      src={project.cover}
                      alt=""
                      width={1200}
                      height={750}
                      sizes="(max-width: 768px) 92vw, 420px"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </BrowserFrame>
                )}
                <p className="mt-5 text-[1.125rem] font-medium tracking-[-0.02em]">
                  {project.name} <span className="text-faint">· {categories[project.category]}</span>
                </p>
                <p className="mt-2 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted">{project.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] underline decoration-line-strong underline-offset-4 transition-colors group-hover:decoration-ink">
                  {cta}
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
