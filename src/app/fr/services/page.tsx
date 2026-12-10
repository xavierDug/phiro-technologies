import type { Metadata } from "next";

import { ServicesHub } from "@/components/services/services-hub";
import { SERVICES_HUB } from "@/content/service-paths";
import { getServices } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";

const meta = getServices("fr").chrome.hub.meta;

export const metadata: Metadata = buildMetadata({
  title: meta.title,
  description: meta.description,
  path: SERVICES_HUB,
  locale: "fr",
});

export default function FrenchServicesPage() {
  return <ServicesHub locale="fr" />;
}
