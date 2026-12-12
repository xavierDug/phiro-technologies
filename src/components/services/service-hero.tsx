import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";
import { Magnetic } from "@/components/motion/magnetic";
import { SonarGrid } from "@/components/ui/sonar-grid";
import { OFFER_ANCHORS } from "@/content/navigation";
import { fillPrices } from "@/content/offer";
import { getProjects } from "@/content/projects";
import { SERVICES_HUB } from "@/content/service-paths";
import type { ServicePage, ServicesChrome } from "@/content/services";
import { localePath, type Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

import { Glance } from "./glance";

/** A real capture in browser chrome, labelled with the project it comes from. Bleeds off the stage's bottom edge. */
function Capture({
  src,
  label,
  className,
  sizes,
  priority = false,
  delay,
}: {
  src: string;
  label: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  delay: number;
}) {
  return (
    <figure
      className={cn("browser-frame fade-up absolute m-0 rounded-[14px] rounded-b-none", className)}
      style={{ "--delay": `${delay}ms` } as React.CSSProperties}
    >
      <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-line bg-card px-3 sm:h-9 sm:px-3.5">
        <span className="size-2 rounded-full bg-panel sm:size-2.5" />
        <span className="size-2 rounded-full bg-panel sm:size-2.5" />
        <span className="size-2 rounded-full bg-panel sm:size-2.5" />
        <span className="mx-auto hidden h-6 -translate-x-5 items-center rounded-full bg-paper px-3 font-mono text-[0.6875rem] tracking-[0.06em] text-muted sm:inline-flex">
          {label}
        </span>
      </div>
      <Image
        src={src}
        alt=""
        width={1600}
        height={1000}
        sizes={sizes}
        priority={priority}
        className="block aspect-[16/10] w-full object-cover object-top"
      />
    </figure>
  );
}

/**
 * Editorial split: the statement on the left, the lead and the two actions on
 * the right. Under it, a wide stage with the page's own proof: real captures of
 * work Phiro built, and the facts that matter, so the first screen already
 * shows something true. Entrances are CSS (no hydration wait for the LCP).
 */
export function ServiceHero({ page, chrome, locale }: { page: ServicePage; chrome: ServicesChrome; locale: Locale }) {
  const { hero } = page;
  const anchors = OFFER_ANCHORS[locale];
  const words = hero.title.split(" ");
  const all = getProjects(locale);
  const work = page.proof.projects
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p) => p !== undefined && p.coverStyle !== "mark")
    .slice(0, 2);
  const [front, back] = work;

  return (
    <section aria-labelledby="service-title" className="relative isolate -mt-[4.5rem] overflow-hidden pt-[4.5rem]">
      <SonarGrid area={[0.62, 0.08, 0.95, 0.3]} className="h-[min(100%,48rem)]" />
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-10 sm:pt-[clamp(3rem,6vw,5rem)] sm:pb-[clamp(4rem,7vw,6rem)]">
        <nav aria-label="Breadcrumb" className="fade-up mb-8 sm:mb-10" style={{ "--delay": "0ms" } as React.CSSProperties}>
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.12em] text-faint uppercase">
            <li>
              <Link href={localePath(SERVICES_HUB, locale)} className="transition-colors hover:text-ink">
                {chrome.breadcrumbServices}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-muted">
              {hero.eyebrow}
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1
            id="service-title"
            className="max-w-[14ch] text-[clamp(2.75rem,6.2vw,6rem)] leading-[0.98] tracking-[-0.045em] lg:col-span-7"
          >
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
                <span className="accent">{hero.accent}</span>.
              </span>
            </span>
          </h1>

          <div className="lg:col-span-5 lg:pb-2">
            <p
              className="fade-up max-w-[32rem] text-lg leading-relaxed text-muted"
              style={{ "--delay": "220ms" } as React.CSSProperties}
            >
              {hero.lead}
            </p>
            <div
              className="fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ "--delay": "320ms" } as React.CSSProperties}
            >
              <Magnetic>
                <ButtonLink href={`#${anchors.book}`} icon="down" className="w-full sm:w-auto">
                  {chrome.book}
                </ButtonLink>
              </Magnetic>
              <ButtonLink href={`#${anchors.packages}`} variant="outline">
                {chrome.seePricing}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Stage. */}
        <div
          className="fade-up relative mt-[clamp(3rem,6vw,4.5rem)] overflow-hidden rounded-[28px] border border-line bg-panel"
          style={{ "--delay": "420ms" } as React.CSSProperties}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.09)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_70%_80%_at_68%_40%,black,transparent)]"
          />
          <div aria-hidden="true" className="absolute top-1/2 left-[64%] size-[38rem] -translate-1/2 rounded-full border border-line" />
          <div aria-hidden="true" className="absolute top-1/2 left-[64%] size-[56rem] -translate-1/2 rounded-full border border-line" />

          <div className="relative grid gap-8 px-5 pt-5 sm:px-8 sm:pt-8 lg:grid-cols-[minmax(0,21rem)_1fr] lg:gap-10 lg:px-12 lg:pt-12">
            {/* Facts. */}
            <div
              className="fade-up z-[2] self-start rounded-[18px] border border-line bg-card p-5 shadow-[0_28px_56px_-28px_rgb(0_0_0/0.7)] lg:mt-8 lg:p-6"
              style={{ "--delay": "520ms" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between border-b border-line pb-3.5">
                <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{chrome.glanceLabel}</p>
                <span aria-hidden="true" className="size-2 rounded-full bg-gold shadow-[0_0_0_4px_rgb(245_200_67/0.25)]" />
              </div>
              <ul className="divide-y divide-line">
                {hero.glance.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-3.5 text-[0.9375rem] text-muted last:pb-0.5">
                    <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-gold text-on-gold">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    <span>
                      <Glance text={fillPrices(item, locale)} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Real work. */}
            <div className="relative h-[clamp(13rem,34vw,24rem)]">
              {back && (
                <Capture
                  src={back.cover}
                  label={`${chrome.workLabel} · ${back.name}`}
                  sizes="(max-width: 1024px) 60vw, 520px"
                  delay={640}
                  className="top-4 left-0 hidden w-[66%] origin-bottom-left -rotate-[3deg] sm:block"
                />
              )}
              {front && (
                <Capture
                  src={front.cover}
                  label={`${chrome.workLabel} · ${front.name}`}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 70vw, 620px"
                  priority
                  delay={560}
                  className={cn("z-[1] w-full sm:w-[80%]", back ? "top-0 sm:top-12 sm:right-0" : "top-0 sm:left-1/2 sm:-translate-x-1/2")}
                />
              )}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-20 bg-[linear-gradient(to_bottom,transparent,var(--panel))]"
          />
        </div>
      </div>
    </section>
  );
}
