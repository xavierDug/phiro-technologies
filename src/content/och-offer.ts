/**
 * OCH Planner partner offer (`/och-planner`, `/fr/och-planner`): types, the
 * partner price table and the locale accessor. Copy lives in
 * `och-offer.en.ts` / `och-offer.fr.ts`.
 *
 * These are partner prices, deliberately separate from `OFFER_PRICES` (the
 * public `/websites` packages). Prose that mentions a price uses a `{token}`
 * filled by `fillOchPrices`, so the two languages can never quote different
 * amounts.
 */

import { formatPrice } from "@/content/offer";
import type { Locale } from "@/lib/seo";
import type { FixedTierId } from "@/server/leads/lead.dto";
import { ochOfferEn } from "@/content/och-offer.en";
import { ochOfferFr } from "@/content/och-offer.fr";

/** CAD, before taxes. */
export const OCH_PRICES = {
  essential: 600,
  complete: 1100,
  hosting: 39,
  revision: 200,
} as const;

type OchPriceKey = keyof typeof OCH_PRICES;

/** Replaces `{essential}`, `{hosting}`… with formatted, locale-aware prices. */
export function fillOchPrices(text: string, locale: Locale): string {
  return text.replace(/\{(\w+)\}/g, (token, key: string) =>
    key in OCH_PRICES ? formatPrice(OCH_PRICES[key as OchPriceKey], locale) : token
  );
}

/** The live demo garage. Swap `url` when the public demo link is ready. */
export const OCH_DEMO = {
  url: "https://test-autoshop.vercel.app/",
  displayUrl: "test-autoshop.vercel.app",
  image: "/och-demo-dufresne.webp",
  width: 2000,
  height: 1034,
  /**
   * Where each numbered note sits on the screenshot, in % of the image. Same
   * order as `demo.notes`: the call button, the open-now box, the Google
   * rating, the headline that names the service and the town. Each pin sits
   * on its element's corner so it never covers the words. Move these if the
   * screenshot changes.
   */
  pins: [
    { x: 53.6, y: 53 },
    { x: 24.2, y: 53 },
    { x: 32.6, y: 70.1 },
    { x: 49.8, y: 21.6 },
  ],
} as const;

/** Phone captures of the demo, in the order the mobile section shows them. */
export const OCH_MOBILE_SCREENS = [
  { src: "/och-mobile-booking.png", width: 435, height: 953 },
  { src: "/och-mobile-hero.png", width: 438, height: 955 },
  { src: "/och-mobile-team.png", width: 442, height: 951 },
] as const;

interface Heading {
  eyebrow: string;
  title: string;
  accent: string;
}

export interface OchTier {
  id: FixedTierId;
  name: string;
  blurb: string;
  features: string[];
  cta: string;
  /** Short tag on the featured card. */
  tag?: string;
}

export interface OchOfferContent {
  meta: { title: string; description: string };
  lockupLabel: string;
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    primary: string;
    secondary: string;
    /** Label + value pairs; `{token}` prices allowed in values. */
    facts: { label: string; value: string }[];
    factsLabel: string;
  };
  demo: {
    label: string;
    name: string;
    browse: string;
    alt: string;
    notes: { title: string; body: string }[];
  };
  pricing: Heading & {
    description: string;
    tiers: OchTier[];
    custom: { title: string; body: string; cta: string };
    terms: { label: string; value: string; body: string }[];
  };
  mobile: Heading & {
    lead: string;
    /** Alt text per screen, same order as `OCH_MOBILE_SCREENS`. */
    screens: string[];
  };
  process: Heading & {
    steps: { title: string; body: string }[];
    /** Words inside the small drawn screens beside the steps (decorative). */
    visual: {
      form: string;
      draft: string;
      checks: [string, string];
      review: string;
      notes: [string, string];
      live: string;
      /** A stand-in address, plainly not a real shop. */
      url: string;
    };
  };
  start: Heading & {
    lead: string;
    talk: string;
    or: string;
    form: {
      packageLegend: string;
      business: string;
      businessPlaceholder: string;
      name: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      note: string;
      notePlaceholder: string;
      optional: string;
      submit: string;
      sending: string;
      footnote: string;
      successTitle: string;
      successBody: string;
      errors: {
        businessName: string;
        contactName: string;
        email: string;
        phone: string;
        tier: string;
        note: string;
        server: string;
        network: string;
      };
    };
  };
  faq: Heading & { items: { question: string; answer: string }[] };
  closing: { title: string; accent: string; cta: string; note: string; builtBy: string };
}

export function getOchOffer(locale: Locale): OchOfferContent {
  return locale === "fr" ? ochOfferFr : ochOfferEn;
}
