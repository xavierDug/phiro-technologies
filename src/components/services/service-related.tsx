import Link from "next/link";

import { allPosts } from "@/content/blog";
import type { ServiceKey } from "@/content/service-paths";
import { getServices } from "@/content/services";
import { localePath, type Locale } from "@/lib/seo";

import { ServiceRows } from "./services-hub";

/** The blog article that answers each page's search, by `translationKey`. */
const SERVICE_GUIDES: Partial<Record<ServiceKey, string>> = {
  "website-design": "website-cost-quebec",
  "website-redesign": "website-redesign-signs",
  seo: "business-missing-google-maps",
  garages: "garage-website-what-customers-want",
};

/**
 * Links to the neighbouring service pages, as the hub's ruled rows: crawl
 * paths between them, and a next read for the visitor.
 */
export function ServiceRelated({ keys, guideFor, locale }: { keys: ServiceKey[]; guideFor: ServiceKey; locale: Locale }) {
  const { chrome, pages } = getServices(locale);
  const guideKey = SERVICE_GUIDES[guideFor];
  const guide = guideKey && allPosts.find((post) => post.translationKey === guideKey && post.locale === locale);

  return (
    <section aria-labelledby="related-title" className="mx-auto max-w-7xl px-5 sm:px-10">
      <div className="border-t border-line py-20 sm:py-[clamp(5rem,8vw,7rem)]">
        <h2 id="related-title" className="eyebrow mb-6">
          {chrome.relatedTitle}
        </h2>
        <ServiceRows keys={keys} pages={pages} locale={locale} />
        {guide && (
          <p className="mt-8 text-[0.9375rem] text-muted">
            <span className="mr-2 font-mono text-xs tracking-[0.12em] text-faint uppercase">{chrome.guideLabel}</span>
            <Link
              href={localePath(`/blog/${guide.slug}`, locale)}
              className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
            >
              {guide.title}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
