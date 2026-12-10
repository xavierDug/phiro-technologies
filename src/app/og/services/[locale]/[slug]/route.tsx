import { SERVICE_KEYS, SERVICE_SLUGS, serviceKeyFromSlug } from "@/content/service-paths";
import { getServicePage } from "@/content/services";
import { renderOgCard } from "@/lib/og-card";
import { LOCALES, type Locale } from "@/lib/seo";

/** Social card per service page, prerendered: `/og/services/fr/<slug>`. */
export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => SERVICE_KEYS.map((key) => ({ locale, slug: SERVICE_SLUGS[key][locale] })));
}

export async function GET(_: Request, { params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const key = serviceKeyFromSlug(slug, locale as Locale);
  if (!key) return new Response("Not found", { status: 404 });
  const { hero } = getServicePage(key, locale as Locale);
  return renderOgCard({ eyebrow: hero.eyebrow, title: hero.title, accent: hero.accent, end: "." });
}
