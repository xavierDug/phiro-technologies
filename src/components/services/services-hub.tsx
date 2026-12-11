import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { illustrations } from "@/components/illustrations/registry";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ClosingCta } from "@/components/sections/closing-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { fillPrices } from "@/content/offer";
import { SERVICES_HUB, SERVICE_KEYS, servicePath, type ServiceKey } from "@/content/service-paths";
import { getServices, type ServicePage } from "@/content/services";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { localePath, type Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

import { Glance } from "./glance";

/** Name, number, lead, the round arrow and the glance chips: shared by both card shapes. */
function CardText({ page, index, locale, className }: { page: ServicePage; index: number; locale: Locale; className?: string }) {
  return (
    <div className={cn("flex flex-1 flex-col p-6 lg:p-7", className)}>
      <div className="flex items-start justify-between gap-6">
        <div>
          <p aria-hidden="true" className="font-mono text-xs tracking-[0.14em] text-faint">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-3 text-[clamp(1.5rem,2.2vw,1.875rem)] leading-[1.1] tracking-[-0.035em]">{page.name}</h3>
        </div>
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-on-gold"
        >
          <ArrowUpRight className="size-[1.125rem] transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px" />
        </span>
      </div>
      <p className="mt-3 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted">{page.hero.lead}</p>
      <ul className="mt-auto flex flex-wrap gap-2 pt-6">
        {page.hero.glance.map((item) => (
          <li key={item} className="rounded-full border border-line bg-paper px-3 py-1 text-[0.8125rem] text-muted">
            <Glance text={fillPrices(item, locale)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The page's scene, inset in the card, filling whatever box the layout gives it. */
function CardArt({ page, className }: { page: ServicePage; className?: string }) {
  const Art = illustrations[page.illustration];
  if (!Art) return null;
  return (
    <div className={cn("relative m-2 mb-0 overflow-hidden rounded-[18px] border border-line", className)}>
      <Art className="absolute inset-0 h-full w-full transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]" />
    </div>
  );
}

const CARD =
  "group flex h-full overflow-hidden rounded-[24px] border border-line bg-card transition-[translate,box-shadow,border-color] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_1px_2px_rgb(11_11_13/0.05),0_32px_60px_-34px_rgb(11_11_13/0.35)]";

/** Bento of the services: wide, narrow / narrow, wide on large screens. Scene on top, text under it. */
function ServiceBento({ keys, pages, locale }: { keys: ServiceKey[]; pages: Record<ServiceKey, ServicePage>; locale: Locale }) {
  return (
    <RevealGroup as="ul" className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
      {keys.map((key, i) => {
        const wide = i % 4 === 0 || i % 4 === 3;
        return (
          <RevealItem as="li" key={key} className={wide ? "lg:col-span-7" : "lg:col-span-5"}>
            <Link href={localePath(servicePath(key, locale), locale)} className={cn(CARD, "flex-col")}>
              <CardArt page={pages[key]} className="aspect-[8/5] lg:aspect-auto lg:h-[clamp(16rem,23vw,20rem)]" />
              <CardText page={pages[key]} index={i} locale={locale} />
            </Link>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}

/** Industries: a pair of cards in the same shape as the bento's narrow ones. */
function IndustryCards({ keys, offset, pages, locale }: { keys: ServiceKey[]; offset: number; pages: Record<ServiceKey, ServicePage>; locale: Locale }) {
  return (
    <RevealGroup as="ul" className="grid gap-5 md:grid-cols-2">
      {keys.map((key, i) => (
        <RevealItem as="li" key={key}>
          <Link href={localePath(servicePath(key, locale), locale)} className={cn(CARD, "flex-col")}>
            <CardArt page={pages[key]} className="aspect-[8/5] lg:aspect-auto lg:h-[clamp(16rem,23vw,20rem)]" />
            <CardText page={pages[key]} index={offset + i} locale={locale} />
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

/** `/services` and `/fr/services`: every service and industry page, each with its scene. */
export function ServicesHub({ locale }: { locale: Locale }) {
  const { chrome, pages } = getServices(locale);
  const { hub } = chrome;
  const byKind = (kind: ServicePage["kind"]) => SERVICE_KEYS.filter((key) => pages[key].kind === kind);
  const services = byKind("service");
  const industries = byKind("industry");
  const words = hub.title.split(" ");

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
      <section aria-labelledby="services-hub-title">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-20 sm:px-10 sm:pt-[clamp(3.5rem,7vw,6rem)] sm:pb-28">
          <p className="fade-up eyebrow mb-8" style={{ "--delay": "0ms" } as React.CSSProperties}>
            {hub.eyebrow}
          </p>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1
              id="services-hub-title"
              className="max-w-[13ch] text-[clamp(2.75rem,6.2vw,6rem)] leading-[0.98] tracking-[-0.045em] lg:col-span-7"
            >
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
            <div className="lg:col-span-5 lg:pb-2">
              <p className="fade-up max-w-[32rem] text-lg leading-relaxed text-muted" style={{ "--delay": "220ms" } as React.CSSProperties}>
                {hub.lead}
              </p>
              <p
                className="fade-up mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs tracking-[0.12em] text-muted uppercase"
                style={{ "--delay": "320ms" } as React.CSSProperties}
              >
                <span className="text-faint">{hub.areaLabel}</span>
                {hub.areas.join(" · ")}
              </p>
            </div>
          </div>

          <div className="mt-[clamp(3rem,6vw,5rem)]">
            <h2 className="eyebrow mb-6">{hub.servicesLabel}</h2>
            <ServiceBento keys={services} pages={pages} locale={locale} />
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
            <IndustryCards keys={industries} offset={services.length} pages={pages} locale={locale} />
          </div>
        </div>
      </section>
      <ClosingCta locale={locale} />
    </>
  );
}
