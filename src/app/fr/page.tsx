import type { Metadata } from "next";

import { HomeView } from "@/components/pages/home-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Création de sites web à Montréal",
  description:
    "Studio web montréalais : des sites rapides et clairs pour les PME, en français et en anglais, et les applications web derrière quand un site ne suffit pas.",
  path: "/",
  locale: "fr",
});

export default function FrenchHomePage() {
  return <HomeView locale="fr" />;
}
