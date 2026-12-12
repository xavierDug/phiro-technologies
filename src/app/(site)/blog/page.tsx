import type { Metadata } from "next";

import { BlogIndex } from "@/components/blog/blog-index";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/seo";

const base = buildMetadata({
  title: "Journal",
  description:
    "Plain answers for Québec business owners: what a website costs, why you don't show up on Google Maps, and when a redesign is worth it.",
  path: "/blog",
  locale: "en",
});

export const metadata: Metadata = {
  ...base,
  alternates: {
    ...base.alternates,
    // Feed autodiscovery: readers and several crawlers look for this link tag
    // rather than guessing the feed URL.
    types: { "application/rss+xml": `${SITE_URL}/blog/rss.xml` },
  },
};

export default function BlogPage() {
  return <BlogIndex locale="en" />;
}
