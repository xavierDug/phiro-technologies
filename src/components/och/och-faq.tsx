import { Plus } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Headline } from "@/components/ui/headline";
import { fillOchPrices, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/** Native <details>, like the /websites FAQ: no JS, keyboard-accessible. */
export function OchFaq({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).faq;

  return (
    <section aria-labelledby="och-faq-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-28 sm:px-10 sm:py-40 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-6">{copy.eyebrow}</p>
          <h2 id="och-faq-title" className="max-w-[12ch] text-[clamp(2.5rem,5vw,4.5rem)]">
            <Headline title={copy.title} accent={copy.accent} />
          </h2>
        </div>

        <Reveal className="border-t border-line">
          {copy.items.map((item, i) => (
            <details key={item.question} open={i === 0} className="group border-b border-line">
              <summary className="flex min-h-[4.75rem] cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-xl leading-snug font-medium tracking-[-0.02em]">{item.question}</span>
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong transition-[transform,background-color,border-color,color] duration-300 ease-[var(--ease-expo)] group-open:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-on-gold"
                >
                  <Plus strokeWidth={1.75} className="size-4" />
                </span>
              </summary>
              <p className="max-w-[40rem] pr-12 pb-7 leading-relaxed text-muted">{fillOchPrices(item.answer, locale)}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
