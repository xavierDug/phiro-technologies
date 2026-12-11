import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getSiteContent } from "@/content/site";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";

/** Who builds it and how: the founder's photo, the promise, the four steps. */
export function Founder({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const team = dict.sections.about.team;
  const copy = dict.sections.founder;
  const { processSteps } = getSiteContent(locale);

  return (
    <section aria-labelledby="founder-heading" className="mx-auto max-w-7xl px-5 pb-28 sm:px-10 sm:pb-36">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 lg:gap-20">
        <Image
          src="/XavierDugal.jpg"
          alt={team.imageAlt}
          width={980}
          height={2000}
          sizes="(max-width: 768px) 90vw, 460px"
          className="aspect-[4/5] w-full rounded-[18px] object-cover object-[50%_12%]"
        />
        <div className="min-w-0">
          <h2 id="founder-heading" className="eyebrow mb-8">
            {team.eyebrow}
          </h2>
          <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.035em] text-balance">
            {team.description}
          </p>

          <h3 className="eyebrow mt-12 mb-6">{copy.stepsLabel}</h3>
          <ol className="grid gap-x-10 gap-y-6 border-t border-line-strong pt-7 sm:grid-cols-2">
            {processSteps.map((step) => (
              <li key={step.index}>
                <p className="font-mono text-xs tracking-[0.14em] text-faint">{step.index}</p>
                <p className="mt-2 font-display text-lg font-medium tracking-[-0.02em]">{step.title}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
            <div>
              <p className="font-display text-lg font-medium">{team.name}</p>
              <p className="mt-1 text-sm text-muted">{team.role}</p>
            </div>
            <Link href={localePath("/about", locale)} className="group inline-flex items-center gap-1.5 text-sm font-medium">
              <span className="link-draw">{copy.link}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
