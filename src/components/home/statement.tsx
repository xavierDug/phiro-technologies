import { ScrollHighlight } from "@/components/home/scroll-highlight";
import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/seo";

/** One statement, alone on its screen. The scroll-linked highlight is the page's first moment. */
export function Statement({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.statement;

  return (
    <section aria-labelledby="statement-heading" className="mx-auto max-w-7xl px-5 sm:px-10">
      <div className="grid min-h-[80svh] content-center gap-8 border-t border-line py-28 sm:py-40 lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-10">
        <h2 id="statement-heading" className="eyebrow lg:mt-4">
          {copy.eyebrow}
        </h2>
        <ScrollHighlight
          lead={copy.lead}
          strong={copy.strong}
          end={copy.end}
          className="max-w-[22ch] font-display text-[clamp(2.25rem,4.2vw,3.625rem)] leading-[1.08] font-medium tracking-[-0.04em] text-ink"
        />
      </div>
    </section>
  );
}
