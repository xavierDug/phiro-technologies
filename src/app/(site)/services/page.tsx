import type { Metadata } from "next";

import { ServicesHub } from "@/components/services/services-hub";
import { SERVICES_HUB } from "@/content/service-paths";
import { getServices } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";

const meta = getServices("en").chrome.hub.meta;

export const metadata: Metadata = buildMetadata({
  title: meta.title,
  description: meta.description,
  path: SERVICES_HUB,
  locale: "en",
});

export default function ServicesPage() {
  return <ServicesHub locale="en" />;
}
