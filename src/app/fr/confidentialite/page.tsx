import type { Metadata } from "next";

import { PrivacyView } from "@/components/pages/privacy-view";
import { getPrivacy } from "@/content/privacy";
import { buildMetadata } from "@/lib/metadata";
import { TRANSLATED_PATHS } from "@/lib/seo";

const { meta } = getPrivacy("fr");

export const metadata: Metadata = buildMetadata({
  title: meta.title,
  description: meta.description,
  path: TRANSLATED_PATHS["/privacy"].fr,
  alternatePaths: TRANSLATED_PATHS["/privacy"],
  locale: "fr",
});

export default function FrenchPrivacyPage() {
  return <PrivacyView locale="fr" />;
}
