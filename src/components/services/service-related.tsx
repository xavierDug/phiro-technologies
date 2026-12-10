import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { servicePath, type ServiceKey } from "@/content/service-paths";
import { getServices } from "@/content/services";
import { localePath, type Locale } from "@/lib/seo";

/** Links to the neighbouring service pages: crawl paths between them, and a next read for the visitor. */
export function ServiceRelated({ keys, locale }: { keys: ServiceKey[]; locale: Locale }) {
  const { chrome, pages } = getServices(locale);

  return (
    <section aria-labelledby="related-title" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 sm:py-[clamp(4rem,7vw,6rem)]">
        <h2 id="related-title" className="eyebrow mb-8">
          {chrome.relatedTitle}
        </h2>
        <RevealGroup as="ul" className="grid gap-4 md:grid-cols-3">
          {keys.map((key) => {
            const page = pages[key];
            return (
              <RevealItem as="li" key={key}>
                <Link
                  href={localePath(servicePath(key, locale), locale)}
                  className="group flex h-full flex-col rounded-[18px] border border-line bg-card px-7 pt-7 pb-6 transition-colors duration-300 hover:border-line-strong"
                >
                  <h3 className="text-[1.375rem] tracking-[-0.03em]">{page.name}</h3>
                  <p className="mt-2.5 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{page.hero.lead}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.9375rem]">
                    {chrome.learnMore}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
