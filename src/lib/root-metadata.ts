import type { Metadata, Viewport } from "next";

import {
  LOCALES,
  OG_LOCALE,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  localePath,
  languageAlternates,
  type Locale,
} from "@/lib/seo";

/**
 * Site-wide metadata defaults, shared by the two root layouts (`(site)` for
 * English, `fr` for French). Pages override title, description, canonical and
 * alternates through `buildMetadata`; what is left here is the brand, the
 * title template, robots, icons and verification, plus a sensible fallback for
 * any page that sets nothing (the English home page relies on it).
 */
const COPY: Record<Locale, { defaultTitle: string; description: string; shortDescription: string }> = {
  en: {
    defaultTitle: `${SITE_NAME} — Web Design & Development in Montréal`,
    description:
      "Montréal web studio building fast, clear websites for small businesses, in French and English, plus the web apps behind them when a site is not enough.",
    shortDescription:
      "Montréal web studio building fast, clear websites for small businesses, and the web apps behind them when a site is not enough.",
  },
  fr: {
    defaultTitle: `${SITE_NAME} — Création de sites web à Montréal`,
    description:
      "Studio web montréalais : des sites rapides et clairs pour les PME, en français et en anglais, et les applications web derrière quand un site ne suffit pas.",
    shortDescription:
      "Studio web montréalais : des sites rapides et clairs pour les PME, et les applications web derrière quand un site ne suffit pas.",
  },
};

export function rootMetadata(locale: Locale): Metadata {
  const copy = COPY[locale];

  return {
    // MUST be the host that serves 200s. The bare apex redirects to www, so
    // building canonicals on it points every crawler at a redirect and splits
    // ranking signals across two hostnames.
    metadataBase: new URL(SITE_URL),
    title: {
      default: copy.defaultTitle,
      template: `%s — ${SITE_NAME}`,
    },
    description: copy.description,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "technology",
    keywords: [
      "web design Montréal",
      "website development Montréal",
      "web development agency Québec",
      "Next.js development",
      ".NET development",
      "agence web Montréal",
    ],
    alternates: {
      canonical: localePath("/", locale),
      languages: languageAlternates("/"),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${SITE_NAME} — ${SITE_TAGLINE}`,
      description: copy.shortDescription,
      url: `${SITE_URL}${localePath("/", locale)}`,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((other) => other !== locale).map(
        (other) => OG_LOCALE[other]
      ),
      images: [{ url: "/og-default.png", alt: `${SITE_NAME} — ${SITE_TAGLINE}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} — ${SITE_TAGLINE}`,
      description: copy.shortDescription,
      images: ["/og-default.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/favicon.ico",
      apple: "/PhiroTechnoNoText.png",
    },
    verification: {
      google: "Hn9NQOXHWvapap2vHQQRG1PQYfTqK4DZ8sIdApgkfFA",
    },
  };
}

export const rootViewport: Viewport = {
  themeColor: "#0b0b0d",
  colorScheme: "light",
};
