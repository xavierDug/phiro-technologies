import { allPosts, getPost } from "@/content/blog";
import { renderOgCard } from "@/lib/og-card";
import type { Locale } from "@/lib/seo";

/** Social card per blog post, prerendered: `/og/blog/fr/<slug>`. */
export const dynamic = "force-static";

export function generateStaticParams() {
  return allPosts.map((post) => ({ locale: post.locale, slug: post.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = getPost(slug, locale as Locale);
  if (!post) return new Response("Not found", { status: 404 });
  return renderOgCard({ eyebrow: post.category, title: post.title });
}
