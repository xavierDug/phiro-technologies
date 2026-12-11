import { ScrollHighlight } from "@/components/home/scroll-highlight";
import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/seo";

/** One statement, alone on its screen. The scroll-linked highlight is the page's first moment. */
export function Statement({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.statement;

  return (
    <section
      aria-labelledby="statement-heading"
      className="mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-center gap-10 px-5 py-28 sm:px-10 sm:py-40"
    >
      <h2 id="statement-heading" className="eyebrow">
        {copy.eyebrow}
      </h2>
      <ScrollHighlight
        lead={copy.lead}
        strong={copy.strong}
        end={copy.end}
        className="max-w-[22ch] font-display text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.12] font-medium tracking-[-0.04em] text-ink"
      />
    </section>
  );
}
