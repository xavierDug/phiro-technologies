import type { Metadata } from "next";

import { PrivacyView } from "@/components/pages/privacy-view";
import { getPrivacy } from "@/content/privacy";
import { buildMetadata } from "@/lib/metadata";
import { TRANSLATED_PATHS } from "@/lib/seo";

const { meta } = getPrivacy("en");

export const metadata: Metadata = buildMetadata({
  title: meta.title,
  description: meta.description,
  path: TRANSLATED_PATHS["/privacy"].en,
  alternatePaths: TRANSLATED_PATHS["/privacy"],
  locale: "en",
});

export default function PrivacyPage() {
  return <PrivacyView locale="en" />;
}
