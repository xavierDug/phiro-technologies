import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/headline";
import { getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/** Four ruled rows: number, step, what happens. */
export function OchProcess({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).process;

  return (
    <section aria-labelledby="och-process-title" className="mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-36">
      <SectionHeading id="och-process-title" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} />

      <RevealGroup as="ol" className="mt-16 border-t border-line">
        {copy.steps.map((step, i) => (
          <RevealItem
            as="li"
            key={step.title}
            className="grid gap-3 border-b border-line py-8 sm:py-9 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-12"
          >
            <span className="pt-2.5 font-mono text-[0.6875rem] tracking-[0.18em] text-faint">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1] tracking-[-0.03em]">{step.title}</h3>
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-muted md:pt-1.5">{step.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
