import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { OfferFaq } from "@/components/offer/offer-faq";
import { ClosingCta } from "@/components/sections/closing-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/headline";
import { SonarGrid } from "@/components/ui/sonar-grid";
import { getDictionary } from "@/content/dictionaries";
import { OFFER_ANCHORS } from "@/content/navigation";
import { OFFER_PRICES, fillPrices, formatPrice, getOffer } from "@/content/offer";
import { mediaSize } from "@/content/media";
import { getProjects } from "@/content/projects";
import { SERVICES_HUB, SERVICE_KEYS, servicePath, type ServiceKey } from "@/content/service-paths";
import { getServices, type ServicePage } from "@/content/services";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { localePath, type Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

import { Glance } from "./glance";
import { PackageChapters, type PackageChapter } from "./package-chapters";

/** A real site of about each package's size, shown beside it. */
const CHAPTER_WORK: Record<string, string> = {
  essential: "coach-fitness",
  standard: "soudure-flf",
  custom: "och-planner",
};

/** One ruled row per page: name, lead, its first glance fact, the round arrow. */
export function ServiceRows({ keys, pages, locale }: { keys: ServiceKey[]; pages: Record<ServiceKey, ServicePage>; locale: Locale }) {
  return (
    <ul className="border-b border-line">
      {keys.map((key) => {
        const page = pages[key];
        return (
          <li key={key} className="border-t border-line">
            <Link
              href={localePath(servicePath(key, locale), locale)}
              className="group -mx-4 grid items-center gap-x-8 gap-y-3 rounded-[20px] px-4 py-7 transition-colors duration-300 hover:bg-panel sm:-mx-6 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_11rem_2.75rem] md:py-9"
            >
              <h3 className="text-[clamp(1.875rem,3vw,2.75rem)] leading-none tracking-[-0.045em]">{page.name}</h3>
              <p className="max-w-[28rem] text-[0.9375rem] leading-relaxed text-muted">{page.hero.lead}</p>
              <p className="text-sm text-muted md:text-right">
                <Glance text={fillPrices(page.hero.glance[0], locale)} />
              </p>
              <span
                aria-hidden="true"
                className="hidden size-11 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-on-gold md:grid"
              >
                <ArrowUpRight className="size-[1.125rem] transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Hosting and Care side by side; Care, the one that saves emails, carries the gold edge. */
export function HubPlans({ locale }: { locale: Locale }) {
  const offer = getOffer(locale);
  const copy = offer.plans;
  const extras = offer.extras.items.map((item) => `${item.label} ${fillPrices(item.value, locale)}${item.note ? ` ${item.note}` : ""}`);

  return (
    <section aria-labelledby="plans-title" className="mx-auto max-w-7xl px-5 sm:px-10">
      <div className="border-t border-line py-28 sm:py-36">
        <SectionHeading id="plans-title" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} description={copy.description} />
        <Reveal className="mt-14 grid gap-5 md:grid-cols-2 sm:mt-18">
          {copy.items.map((plan, i) => (
            <div
              key={plan.name}
              className={cn("flex min-w-0 flex-col gap-5 rounded-[20px] border bg-panel p-7 sm:p-10", i === 1 ? "border-gold/50" : "border-line")}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[2rem] tracking-[-0.035em]">{plan.name}</h3>
                <p
                  className={cn(
                    "rounded-full px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.14em] uppercase",
                    i === 1 ? "bg-gold text-on-gold" : "border border-line-strong text-muted"
                  )}
                >
                  {plan.badge}
                </p>
              </div>
              <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-display text-[clamp(3rem,12vw,4rem)] leading-none font-medium tracking-[-0.045em] tabular-nums">
                  {formatPrice(OFFER_PRICES[plan.priceKey], locale)}
                </span>
                <span className="font-mono text-xs text-faint">{copy.perMonth}</span>
              </p>
              <p className="leading-relaxed text-muted">{plan.body}</p>
            </div>
          ))}
        </Reveal>
        <p className="mt-7 font-mono text-xs text-faint">
          {offer.extras.label}: {extras.join(" · ")}
        </p>
      </div>
    </section>
  );
}

/** The three packages as chapters, each beside a real site of about its size. */
export function packageChapters(locale: Locale): PackageChapter[] {
  const offer = getOffer(locale);
  const projects = getProjects(locale);
  return offer.packages.items.flatMap((item) => {
    const work = projects.find((p) => p.slug === CHAPTER_WORK[item.id]);
    if (!work) return [];
    return [
      {
        id: item.id,
        name: item.name,
        price: item.priceKey ? formatPrice(OFFER_PRICES[item.priceKey], locale) : offer.packages.quoted,
        blurb: item.blurb,
        delivery: item.delivery,
        features: item.features,
        recommended: item.recommended ? offer.packages.recommended : undefined,
        cta: item.cta,
        image: { src: work.cover, alt: work.title, ...mediaSize(work.cover) },
      },
    ];
  });
}

/**
 * `/services` and `/fr/services`. The hero (with the sonar field) lists every
 * service and industry page as rows; below it, the packages as pinned
 * chapters (the page's moment), the monthly plans and the questions.
 */
export function ServicesHub({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { chrome, pages } = getServices(locale);
  const offer = getOffer(locale);
  const { hub } = chrome;
  const byKind = (kind: ServicePage["kind"]) => SERVICE_KEYS.filter((key) => pages[key].kind === kind);
  const services = byKind("service");
  const industries = byKind("industry");
  const words = hub.title.split(" ");
  const websites = localePath(servicePath("website-design", locale), locale);
  const bookHref = `${websites}#${OFFER_ANCHORS[locale].book}`;

  const chapters = packageChapters(locale);

  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema(
            [
              { name: chrome.breadcrumbHome, path: "/" },
              { name: chrome.breadcrumbServices, path: SERVICES_HUB },
            ],
            locale
          )
        )}
      />
      <section aria-labelledby="services-hub-title" className="relative isolate -mt-[4.5rem] overflow-hidden pt-[4.5rem]">
        <SonarGrid area={[0.6, 0.12, 0.95, 0.45]} className="h-[min(100%,56rem)]" />
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-10 sm:pt-[clamp(4rem,8vw,7.5rem)] sm:pb-32">
          <p className="fade-up eyebrow mb-8" style={{ "--delay": "0ms" } as React.CSSProperties}>
            {hub.eyebrow}
          </p>
          <h1 id="services-hub-title" className="max-w-[14ch] text-[clamp(3rem,7.4vw,6.75rem)] leading-[0.96] tracking-[-0.045em]">
            {words.map((word, i) => (
              <span key={i}>
                <span className="word-mask">
                  <span className="word-rise" style={{ "--i": i } as React.CSSProperties}>
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
            <span className="word-mask">
              <span className="word-rise" style={{ "--i": words.length } as React.CSSProperties}>
                <span className="accent">{hub.accent}</span>.
              </span>
            </span>
          </h1>
          <div
            className="fade-up mt-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-8"
            style={{ "--delay": "260ms" } as React.CSSProperties}
          >
            <div>
              <p className="max-w-[34rem] text-lg leading-relaxed text-muted">{hub.lead}</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs tracking-[0.12em] text-muted uppercase">
                <span className="text-faint">{hub.areaLabel}</span>
                {hub.areas.join(" · ")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={bookHref} icon="up-right">
                {dict.common.bookCall}
              </ButtonLink>
              <ButtonLink href={localePath("/projects", locale)} variant="outline">
                {dict.common.seeWork}
              </ButtonLink>
            </div>
          </div>

          <div className="mt-24 sm:mt-32">
            <h2 className="eyebrow mb-6">{hub.servicesLabel}</h2>
            <ServiceRows keys={services} pages={pages} locale={locale} />
          </div>

          <div className="mt-20">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <h2 className="eyebrow shrink-0">{hub.industriesLabel}</h2>
              <p className="text-sm text-muted sm:text-right">
                {hub.industriesNote}{" "}
                <Link
                  href={localePath("/contact", locale)}
                  className="whitespace-nowrap text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
                >
                  {hub.industriesNoteLink}
                </Link>
              </p>
            </div>
            <ServiceRows keys={industries} pages={pages} locale={locale} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="border-t border-line" />
      </div>
      <PackageChapters
        chapters={chapters}
        eyebrow={offer.packages.eyebrow}
        title={offer.packages.title}
        accent={offer.packages.accent}
        terms={offer.packages.description}
        bookHref={bookHref}
      />
      <HubPlans locale={locale} />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="border-t border-line" />
      </div>
      <OfferFaq locale={locale} />
      <ClosingCta locale={locale} />
    </>
  );
}
