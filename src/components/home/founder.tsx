import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Headline } from "@/components/ui/headline";
import { getDictionary } from "@/content/dictionaries";
import { localePath, type Locale } from "@/lib/seo";

/**
 * Who builds it: the founder's photo and the promise, on the page's one light
 * band (`.theme-light` restores the paper palette and the gold highlighter).
 */
export function Founder({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const team = dict.sections.about.team;
  const copy = dict.sections.founder;

  return (
    <section aria-labelledby="founder-heading" className="theme-light mb-24 py-28 sm:mb-32 sm:py-44">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 lg:gap-20">
        <Image
          src="/XavierDugal.jpg"
          alt={team.imageAlt}
          width={980}
          height={2000}
          sizes="(max-width: 768px) 90vw, 460px"
          className="aspect-[4/5] w-full rounded-[26px] bg-panel object-cover object-[50%_12%]"
        />
        <div className="min-w-0">
          <p className="eyebrow mb-7">{team.eyebrow}</p>
          <h2 id="founder-heading" className="max-w-[16ch] text-[clamp(2.5rem,5vw,4.5rem)]">
            <Headline title={team.title} accent={team.accent} />
          </h2>
          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-muted">{team.description}</p>

          <div className="mt-14 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-7">
            <div>
              <p className="font-display text-lg font-medium tracking-[-0.02em]">{team.name}</p>
              <p className="mt-1 text-sm text-muted">{team.role}</p>
            </div>
            <Link href={localePath("/about", locale)} className="group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium">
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
