import type { ComponentType } from "react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { stepIllustrations } from "@/components/illustrations/registry";
import { SectionHeading } from "@/components/ui/headline";
import { fillPrices, getOffer, type OfferHeading } from "@/content/offer";
import type { Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

interface ProcessStepsProps {
  locale: Locale;
  heading: OfferHeading;
  /** `{deposit}`-style tokens allowed. */
  description: string;
  steps: { title: string; body: string }[];
  /** One small tile per step, in order, set beside its numeral. Omitted: numerals only. */
  icons?: ComponentType<{ className?: string }>[];
}

/**
 * Numbered steps with large serif-italic numerals; the list itself carries the
 * order. With icons, each numeral gets its tile on the same line.
 */
export function ProcessSteps({ locale, heading, description, steps, icons }: ProcessStepsProps) {
  return (
    <section aria-labelledby="process-title">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-[clamp(5rem,9vw,8rem)]">
        <SectionHeading
          id="process-title"
          eyebrow={heading.eyebrow}
          title={heading.title}
          accent={heading.accent}
          description={fillPrices(description, locale)}
          className="mb-16"
        />
        <RevealGroup as="ol" className="grid gap-y-4 lg:grid-cols-3 lg:gap-10">
          {steps.map((step, i) => {
            const Icon = icons?.[i];
            return (
              <RevealItem as="li" key={step.title}>
                <div className={cn("border-t pt-7 pb-8", i === 0 ? "border-ink" : "border-line-strong")}>
                  <div className="flex items-start justify-between gap-6">
                    <p aria-hidden="true" className="mt-2 font-serif text-[5.5rem] leading-[0.8] tracking-[-0.03em] italic lg:text-[7rem]">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    {Icon && (
                      <div className="w-16 shrink-0 lg:w-[4.5rem]">
                        <Icon />
                      </div>
                    )}
                  </div>
                  <h3 className="mt-9 text-[1.75rem] tracking-[-0.035em]">{step.title}</h3>
                  <p className="mt-3.5 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

/** The website-package steps, shared by `/websites` and the package-based service pages. */
export function OfferProcess({ locale }: { locale: Locale }) {
  const copy = getOffer(locale).process;
  return (
    <ProcessSteps
      locale={locale}
      heading={copy}
      description={copy.description}
      steps={copy.steps}
      icons={stepIllustrations}
    />
  );
}
