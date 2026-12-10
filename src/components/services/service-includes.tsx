import { illustrations } from "@/components/illustrations/registry";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/headline";
import type { ServicePage } from "@/content/services";

/**
 * What the client gets. The heading and the page's scene hold still on the
 * left (sticky on large screens) while the numbered list runs on the right.
 */
export function ServiceIncludes({
  includes,
  illustration,
}: {
  includes: ServicePage["includes"];
  illustration: ServicePage["illustration"];
}) {
  const Art = illustrations[illustration];
  return (
    <section aria-labelledby="includes-title" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-10 sm:py-[clamp(5rem,9vw,8rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="includes-title" eyebrow={includes.eyebrow} title={includes.title} accent={includes.accent} />
          {Art && (
            <div className="mt-10 overflow-hidden rounded-[24px] border border-line">
              <Art />
            </div>
          )}
        </div>
        <RevealGroup as="ul" className="grid content-start gap-x-10 sm:grid-cols-2">
          {includes.items.map((item, i) => (
            <RevealItem as="li" key={item.title} className="border-t border-line-strong pt-6 pb-10">
              <p aria-hidden="true" className="font-mono text-xs tracking-[0.14em] text-faint">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-[1.375rem] tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-2.5 max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted">{item.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
