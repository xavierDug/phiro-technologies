import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceView } from "@/components/services/service-view";
import { fillPrices } from "@/content/offer";
import { SERVICE_KEYS, SERVICE_SLUGS, serviceKeyFromSlug, servicePath } from "@/content/service-paths";
import { getServicePage } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Only the known slugs exist; anything else is a 404, not an on-demand render. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_KEYS.map((key) => ({ slug: SERVICE_SLUGS[key].fr }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const key = serviceKeyFromSlug(slug, "fr");
  if (!key) return {};
  const { meta } = getServicePage(key, "fr");

  return buildMetadata({
    title: meta.title,
    description: fillPrices(meta.description, "fr"),
    path: servicePath(key, "fr"),
    alternatePaths: { en: servicePath(key, "en"), fr: servicePath(key, "fr") },
    locale: "fr",
    image: `/og/services/fr/${slug}`,
  });
}

export default async function FrenchServicePage({ params }: PageProps) {
  const { slug } = await params;
  const key = serviceKeyFromSlug(slug, "fr");
  if (!key) notFound();

  return <ServiceView serviceKey={key} locale="fr" />;
}
