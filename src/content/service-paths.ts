import type { Locale } from "@/lib/seo";

/**
 * Service and industry page slugs, per locale. Kept apart from the page copy
 * (`services.*.ts`) so `lib/seo.ts`, the navbar and the language switcher can
 * know these URLs without bundling any long-form content.
 */

export const SERVICE_KEYS = [
  "website-design",
  "website-redesign",
  "seo",
  "web-apps",
  "garages",
  "gyms",
] as const;

export type ServiceKey = (typeof SERVICE_KEYS)[number];

/** Locale-free path of the services hub. Same word in both languages. */
export const SERVICES_HUB = "/services";

/** Slug under `/services`, per locale. French slugs carry the French search terms. */
export const SERVICE_SLUGS: Record<ServiceKey, Record<Locale, string>> = {
  "website-design": { en: "website-design", fr: "creation-site-web" },
  "website-redesign": { en: "website-redesign", fr: "refonte-site-web" },
  seo: { en: "seo", fr: "referencement-seo" },
  "web-apps": { en: "web-apps", fr: "applications-web" },
  garages: { en: "websites-for-garages", fr: "site-web-garage" },
  gyms: { en: "websites-for-gyms-and-trainers", fr: "site-web-gym-entraineur" },
};

/** Locale-free path of one service page, e.g. "/services/creation-site-web". */
export function servicePath(key: ServiceKey, locale: Locale): string {
  return `${SERVICES_HUB}/${SERVICE_SLUGS[key][locale]}`;
}

/** Inverse lookup for the dynamic route. */
export function serviceKeyFromSlug(slug: string, locale: Locale): ServiceKey | undefined {
  return SERVICE_KEYS.find((key) => SERVICE_SLUGS[key][locale] === slug);
}

/** `{ en: path, fr: path }` per service, in the shape of `TRANSLATED_PATHS`. */
export const SERVICE_TRANSLATED_PATHS: Record<string, Record<Locale, string>> = Object.fromEntries(
  SERVICE_KEYS.map((key) => [servicePath(key, "en"), { en: servicePath(key, "en"), fr: servicePath(key, "fr") }])
);
