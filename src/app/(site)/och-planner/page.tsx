import type { Metadata } from "next";

import { OchOfferView } from "@/components/pages/och-offer-view";
import { OCH_PATH } from "@/content/navigation";
import { fillOchPrices, getOchOffer } from "@/content/och-offer";
import { buildMetadata } from "@/lib/metadata";

const meta = getOchOffer("en").meta;

export const metadata: Metadata = buildMetadata({
  title: meta.title,
  description: fillOchPrices(meta.description, "en"),
  path: OCH_PATH,
  locale: "en",
  image: "/och-demo-dufresne.webp",
  imageAlt: getOchOffer("en").demo.alt,
  // Partner page: reached from OCH Planner outreach, never from search.
  noIndex: true,
});

export default function OchPlannerPage() {
  return <OchOfferView locale="en" />;
}
