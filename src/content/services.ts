/**
 * Service and industry pages (`/services/*`, `/fr/services/*`): types and the
 * locale accessor. Copy lives in `services.en.ts` / `services.fr.ts`; slugs
 * live in `service-paths.ts`.
 *
 * These are the indexable counterparts of the unlisted `/websites` offer page.
 * They reuse its prices (`OFFER_PRICES`, filled through `{token}`s by
 * `fillPrices`) so a service page can never quote a different amount.
 *
 * Content rule, same as projects: no invented numbers, clients or quotes.
 * Proof is a link to a real case study, never a claim about one.
 */

import type { ServiceKey } from "@/content/service-paths";
import type { OfferHeading } from "@/content/offer";
import type { Locale } from "@/lib/seo";
import { servicesEn } from "@/content/services.en";
import { servicesFr } from "@/content/services.fr";

export type ServiceKind = "service" | "industry";

/** The scene on this page's card in the services hub. Keys of `components/illustrations/registry.ts`. */
export type ServiceIllustrationKey =
  | "hero-website"
  | "hero-redesign"
  | "hero-seo"
  | "hero-app"
  | "hero-garage"
  | "hero-gym";

export interface ServicePage {
  key: ServiceKey;
  kind: ServiceKind;
  /** Short name for links, cards and breadcrumbs. */
  name: string;
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    /** One line under the buttons. `{essential}`-style tokens allowed; bold in **double stars**. */
    glance: string[];
  };
  illustration: ServiceIllustrationKey;
  /** What the client gets. Four to six short items. */
  includes: OfferHeading & { items: { title: string; body: string }[] };
  /**
   * `packages`: the website packages and hosting plans from `/websites`.
   * `quoted`: no fixed price; a short note on how the quote works instead.
   */
  pricing:
    | { mode: "packages" }
    | (OfferHeading & { mode: "quoted"; description: string; points: string[] });
  /**
   * Own steps for work that does not follow the website-package flow.
   * Omitted: the page shows the `/websites` steps, with their illustrations.
   */
  steps?: OfferHeading & { description: string; steps: { title: string; body: string }[] };
  /** Real case studies, by project slug, shown as proof. */
  proof: { title: string; projects: string[] };
  faq: { question: string; answer: string }[];
  /** Other pages worth reading next. */
  related: ServiceKey[];
}

/** Section labels shared by every service page in one language. */
export interface ServicesChrome {
  hub: {
    meta: { title: string; description: string };
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    servicesLabel: string;
    industriesLabel: string;
    /** Beside the industry cards: these are examples, not a limit. */
    industriesNote: string;
    industriesNoteLink: string;
    /** Clients by area, for the service-area line. */
    areaLabel: string;
    areas: string[];
  };
  book: string;
  seePricing: string;
  breadcrumbHome: string;
  breadcrumbServices: string;
  relatedTitle: string;
  /** Before the link to the page's blog article. */
  guideLabel: string;
  learnMore: string;
  seeCaseStudy: string;
  /** Hero stage: title of the facts card, and the label on each capture of real work. */
  glanceLabel: string;
  workLabel: string;
}

export interface ServicesContent {
  chrome: ServicesChrome;
  pages: Record<ServiceKey, ServicePage>;
}

export function getServices(locale: Locale): ServicesContent {
  return locale === "fr" ? servicesFr : servicesEn;
}

export function getServicePage(key: ServiceKey, locale: Locale): ServicePage {
  return getServices(locale).pages[key];
}
