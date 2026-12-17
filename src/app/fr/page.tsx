import type { Metadata } from "next";

import { HomeView } from "@/components/pages/home-view";
import { buildMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/seo";

const homeMetadata = buildMetadata({
  title: "Création de sites web à Montréal",
  description:
    "Studio web montréalais : des sites rapides et clairs pour les PME, en français et en anglais, et les applications web derrière quand un site ne suffit pas.",
  path: "/",
  locale: "fr",
});

export const metadata: Metadata = {
  ...homeMetadata,
  // This page sits in the same segment as the French root layout, and Next
  // only applies a layout's title template to segments below it, so the brand
  // suffix is spelled out here.
  title: { absolute: `Création de sites web à Montréal — ${SITE_NAME}` },
};

export default function FrenchHomePage() {
  return <HomeView locale="fr" />;
}
