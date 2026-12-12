"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { m, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import type { ProjectSummary } from "@/content/projects";
import { useLocale } from "@/components/layout/locale-provider";
import { useLiteMotion } from "@/components/motion/motion-provider";
import { localePath } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** The preview's width in px; its height follows at 4:3. */
const PEEK = 420;
const SPRING = { stiffness: 260, damping: 30, mass: 0.6 };

/**
 * The Work page's moment: an index of names set large, one ruled row each.
 * With a mouse, a screenshot of the hovered project follows the cursor (a
 * spring on a transform) and the other rows dim; keyboard focus parks it at
 * the row's right. The lite tier (touch, reduced motion, modest hardware)
 * skips the preview, and phones get each cover inline instead.
 *
 * Filtering hides rows; no layout animation. The projects arrive as props
 * from the server page, so the case-study prose never ships here.
 */
export function ProjectIndex({ projects, categories }: { projects: ProjectSummary[]; categories: readonly string[] }) {
  const { locale, dict } = useLocale();
  const labels = dict.sections.projectCategories;
  const lite = useLiteMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<string>("All");
  const [hovered, setHovered] = useState<string | null>(null);
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  const counts = useMemo(() => {
    const out: Record<string, number> = { All: projects.length };
    for (const p of projects) out[p.category] = (out[p.category] ?? 0) + 1;
    return out;
  }, [projects]);
  const filters = categories.filter((c) => counts[c]);
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  const place = (px: number, py: number, jump: boolean) => {
    if (jump) {
      x.jump(px);
      y.jump(py);
    } else {
      x.set(px);
      y.set(py);
    }
  };

  const local = (clientX: number, clientY: number) => {
    const r = listRef.current!.getBoundingClientRect();
    return [clientX - r.left, clientY - r.top] as const;
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (lite || event.pointerType !== "mouse") return;
    const [px, py] = local(event.clientX, event.clientY);
    place(px + 40, py - (PEEK * 3) / 8, false);
  };

  const enter = (slug: string, event: React.PointerEvent) => {
    if (lite || event.pointerType !== "mouse") return;
    if (!hovered) {
      const [px, py] = local(event.clientX, event.clientY);
      place(px + 40, py - (PEEK * 3) / 8, true);
    }
    setHovered(slug);
  };

  const focus = (slug: string, event: React.FocusEvent<HTMLAnchorElement>) => {
    if (lite) return;
    const list = listRef.current!.getBoundingClientRect();
    const row = event.currentTarget.getBoundingClientRect();
    place(list.width - PEEK - 96, row.top - list.top + row.height / 2 - (PEEK * 3) / 8, !hovered);
    setHovered(slug);
  };

  return (
    <section aria-label={dict.sections.pages.projects.eyebrow} className="mx-auto max-w-7xl px-5 pb-32 sm:px-10 sm:pb-44">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
        <div role="group" aria-label={labels.All} className="flex flex-wrap gap-2">
          {filters.map((category) => {
            const on = category === active;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={on}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors duration-300",
                  on ? "border-ink bg-ink text-paper" : "border-line-strong hover:border-ink"
                )}
              >
                {labels[category as keyof typeof labels]}
                <span className={cn("font-mono text-xs tabular-nums", on ? "opacity-60" : "text-faint")}>{counts[category]}</span>
              </button>
            );
          })}
        </div>
        <p className="eyebrow" aria-live="polite">
          {visible.length} {visible.length === 1 ? dict.sections.projectCount.one : dict.sections.projectCount.other}
        </p>
      </div>

      <ul
        ref={listRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHovered(null)}
        className="relative border-b border-line"
      >
        {visible.map((project, i) => {
          const on = hovered === project.slug;
          return (
            <li key={project.slug} className="border-t border-line">
              <Link
                href={localePath(`/projects/${project.slug}`, locale)}
                onPointerEnter={(event) => enter(project.slug, event)}
                onFocus={(event) => focus(project.slug, event)}
                onBlur={() => setHovered(null)}
                className={cn(
                  "group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-5 py-8 transition-opacity duration-400 md:grid-cols-[minmax(0,1fr)_12rem_5rem_2.75rem] md:py-9",
                  hovered && !on && "opacity-30"
                )}
              >
                <div className="relative col-span-full aspect-[16/10] overflow-hidden rounded-[18px] border border-line bg-night-high md:hidden">
                  <Image
                    src={project.cover}
                    alt=""
                    fill
                    sizes="100vw"
                    priority={i < 2}
                    className={project.coverStyle === "mark" ? "object-contain p-[18%]" : "object-cover object-top"}
                  />
                </div>
                <h2
                  className={cn(
                    "font-display text-[clamp(2.75rem,5.4vw,4.75rem)] leading-none font-medium tracking-[-0.05em] transition-transform duration-500 ease-[var(--ease-expo)]",
                    on && "translate-x-4"
                  )}
                >
                  {project.name}
                </h2>
                <p className="eyebrow hidden md:block">{labels[project.category]}</p>
                <p className="eyebrow hidden text-right tabular-nums md:block">{project.year}</p>
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-on-gold group-focus-visible:border-gold"
                >
                  <ArrowUpRight className="size-[1.125rem]" />
                </span>
                <p className="eyebrow col-span-full -mt-2 md:hidden">
                  {labels[project.category]} · {project.year}
                </p>
              </Link>
            </li>
          );
        })}

        {!lite && (
          <m.li
            aria-hidden="true"
            style={{ x, y, width: PEEK }}
            className="pointer-events-none absolute top-0 left-0 z-10 hidden md:block"
          >
            <div
              className={cn(
                "relative aspect-[16/10] overflow-hidden rounded-[22px] bg-night-high shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] transition-[opacity,transform] duration-[300ms,450ms] ease-[ease,var(--ease-expo)]",
                hovered ? "scale-100 opacity-100" : "scale-[0.6] opacity-0"
              )}
            >
              {projects.map((project) => (
                <Image
                  key={project.slug}
                  src={project.cover}
                  alt=""
                  fill
                  sizes={`${PEEK}px`}
                  className={cn(
                    "transition-opacity duration-250",
                    project.coverStyle === "mark" ? "object-contain p-[18%]" : "object-cover object-top",
                    hovered === project.slug ? "opacity-100" : "opacity-0"
                  )}
                />
              ))}
            </div>
          </m.li>
        )}
      </ul>
    </section>
  );
}
