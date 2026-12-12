import type { Metadata } from "next";

import { BlogIndex } from "@/components/blog/blog-index";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/seo";

const base = buildMetadata({
  title: "Blogue",
  description:
    "Des réponses claires pour les entrepreneurs québécois : combien coûte un site web, pourquoi vous n'apparaissez pas sur Google Maps, et quand une refonte vaut la peine.",
  path: "/blog",
  locale: "fr",
});

export const metadata: Metadata = {
  ...base,
  alternates: {
    ...base.alternates,
    types: { "application/rss+xml": `${SITE_URL}/blog/rss.xml` },
  },
};

export default function FrenchBlogPage() {
  return <BlogIndex locale="fr" />;
}
