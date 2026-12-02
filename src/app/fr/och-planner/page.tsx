import type { Metadata } from "next";

import { OchOfferView } from "@/components/pages/och-offer-view";
import { OCH_PATH } from "@/content/navigation";
import { fillOchPrices, getOchOffer } from "@/content/och-offer";
import { buildMetadata } from "@/lib/metadata";

const meta = getOchOffer("fr").meta;

export const metadata: Metadata = buildMetadata({
  title: meta.title,
  description: fillOchPrices(meta.description, "fr"),
  path: OCH_PATH,
  locale: "fr",
  image: "/och-demo-dufresne.webp",
  imageAlt: getOchOffer("fr").demo.alt,
  // Page partenaire : on y arrive par OCH Planner, jamais par la recherche.
  noIndex: true,
});

export default function FrenchOchPlannerPage() {
  return <OchOfferView locale="fr" />;
}
