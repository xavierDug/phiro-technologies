import { CircleCheck, FileText, MessageSquare, MonitorSmartphone, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/ui/headline";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { getSiteContent } from "@/content/site";
import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** One icon per deliverable, in step order. */
const DELIVERABLE_ICONS: LucideIcon[] = [FileText, MonitorSmartphone, CircleCheck, MessageSquare];

/**
 * Four steps on one rail: horizontal from `lg`, vertical below. Every node
 * reads the same except the last, which is gold because it is where the rail
 * leads. Each step ends on a "you get" card so the process has receipts.
 */
export function Process({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.process;
  const { processSteps } = getSiteContent(locale);
  const last = processSteps.length - 1;

  return (
    <section className="mx-auto max-w-7xl px-5 py-28 sm:px-10 sm:py-36">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        accent={copy.accent}
        description={copy.description}
      />
      <div className="relative mt-16 lg:mt-20">
        <span aria-hidden="true" className="absolute top-6 right-[calc(25%-3rem)] left-6 hidden h-px bg-line-strong lg:block" />
        <RevealGroup as="ol" className="relative grid lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step, i) => {
            const Icon = DELIVERABLE_ICONS[i] ?? FileText;
            return (
              <RevealItem as="li" key={step.index} className="relative flex gap-5 lg:flex-col lg:gap-6">
                {i < last && (
                  <span
                    aria-hidden="true"
                    className="absolute top-10 bottom-0 left-5 w-px bg-line-strong lg:hidden"
                  />
                )}
                <span
                  className={cn(
                    "relative flex size-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs lg:size-12 lg:text-[0.8125rem]",
                    i === last ? "border-gold bg-gold text-ink" : "border-line-strong bg-paper"
                  )}
                >
                  {step.index}
                </span>
                <div className={cn("flex flex-1 flex-col gap-2.5 pt-1.5 lg:pt-0", i < last && "pb-12 lg:pb-0")}>
                  <h3 className="text-[1.375rem] tracking-[-0.02em]">{step.title}</h3>
                  <p className="leading-relaxed text-muted">{step.description}</p>
                  <div className="mt-3 flex items-center gap-3 self-start rounded-xl border border-line bg-card px-4 py-3 lg:mt-auto lg:self-stretch">
                    <Icon aria-hidden="true" className="size-4 shrink-0" />
                    <div>
                      <p className="font-mono text-[0.625rem] tracking-[0.14em] text-faint uppercase">
                        {copy.youGet}
                      </p>
                      <p className="text-sm font-medium">{step.deliverable}</p>
                    </div>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
