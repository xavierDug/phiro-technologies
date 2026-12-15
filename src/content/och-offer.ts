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
  /** Still of the homepage, used in the "we draft the site" drawing. */
  image: "/och-demo-dufresne.webp",
  width: 2000,
  height: 1034,
  /**
   * The hero recording: 14.4 s, muted, looping, 1920×1200. Re-recorded from
   * the demo site with a scripted cursor and zoom; the poster is its frame 0.
   */
  video: { src: "/och-demo.webm", poster: "/och-demo-poster.jpg", width: 1920, height: 1200 },
  /**
   * Where each chapter of the recording starts and ends, in seconds. Same
   * order as `demo.notes`. Move these if the video is re-cut.
   */
  chapters: [
    [0, 3],
    [3, 6],
    [6, 9],
    [9, 14.4],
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
    /** Words beside the two logos in the lockup pill. */
    lockupTag: string;
    title: string;
    /** Words on the first line from `sm` up; the rest, with the accent, go on the second. */
    firstLine: number;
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
    /** Accessible name of the recording. */
    alt: string;
    /** The recording's chapters, in the order of `OCH_DEMO.chapters`. */
    notes: { title: string; body: string }[];
    chaptersLabel: string;
    play: string;
    pause: string;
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
    /** Words inside the drawings beside the steps (decorative, aria-hidden). */
    visual: {
      form: {
        title: string;
        step: string;
        shopLabel: string;
        /** A stand-in shop, plainly not a real one. */
        shop: string;
        servicesLabel: string;
        /** The first three show as picked. */
        services: [string, string, string, string];
        add: string;
        hoursLabel: string;
        hours: string;
        next: string;
        time: string;
      };
      draft: { url: string; title: string; tag: string; checks: [string, string] };
      review: {
        initials: string;
        sub: string;
        messages: { from: "shop" | "us"; text: string; time: string }[];
      };
      live: { label: string; url: string; call: string; callFrom: string };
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
