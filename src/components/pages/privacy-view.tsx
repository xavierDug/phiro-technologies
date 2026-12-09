import { PageHero } from "@/components/sections/page-hero";
import { PRIVACY_LAST_UPDATED, getPrivacy } from "@/content/privacy";
import { HREFLANG, type Locale } from "@/lib/seo";

/** The privacy policy, shared by `/privacy` and `/fr/confidentialite`. Server only. */
export function PrivacyView({ locale }: { locale: Locale }) {
  const copy = getPrivacy(locale);
  const updated = new Date(`${PRIVACY_LAST_UPDATED}T12:00:00Z`).toLocaleDateString(HREFLANG[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent}>
        <p className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {copy.lastUpdatedLabel} · <time dateTime={PRIVACY_LAST_UPDATED}>{updated}</time>
        </p>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 pb-32 sm:px-10 sm:pb-40">
        {copy.sections.map((section) => (
          <section
            key={section.heading}
            className="grid gap-5 border-t border-line py-12 lg:grid-cols-[240px_1fr] lg:gap-20"
          >
            <h2 className="text-xl leading-snug font-medium tracking-[-0.02em]">{section.heading}</h2>
            <div className="max-w-[46rem] text-lg leading-[1.7] text-ink-soft">
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-faint">
                  {section.list.map((item) => (
                    <li key={item.slice(0, 32)}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
