import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Post } from "@/content/blog/types";
import { readingMinutes } from "@/content/blog/types";
import type { Dictionary } from "@/content/dictionaries/types";
import { formatPostDate, isoDate } from "@/lib/date";
import { localePath, type Locale } from "@/lib/seo";

/**
 * The index below the lead article: numbered, ruled rows. The title is the
 * largest thing in each row and slides a step right on hover; the arrow
 * circle fills. `start` is the number of the first row (the lead is 01).
 * Server component.
 */
export function PostList({
  posts,
  dict,
  locale,
  start = 1,
}: {
  posts: Post[];
  dict: Dictionary;
  locale: Locale;
  start?: number;
}) {
  if (posts.length === 0) return null;

  return (
    <ul className="border-b border-line">
      {posts.map((post, i) => (
        <li key={post.slug} className="border-t border-line">
          <Link
            href={localePath(`/blog/${post.slug}`, locale)}
            className="group grid items-center gap-x-8 gap-y-3 py-9 sm:grid-cols-[4.5rem_minmax(0,1fr)_13rem_3rem] sm:py-10"
          >
            <span className="eyebrow">{String(start + i).padStart(2, "0")}</span>
            <span className="min-w-0">
              <h3 className="max-w-[24ch] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.035em] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-3">
                {post.title}
              </h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{post.excerpt}</p>
            </span>
            <span className="eyebrow leading-relaxed">
              {post.category} · <time dateTime={isoDate(post.publishedAt)}>{formatPostDate(post.publishedAt, locale)}</time>
              <br />
              {readingMinutes(post.body)} {dict.blog.minuteRead}
            </span>
            <span
              aria-hidden="true"
              className="hidden size-12 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-on-gold sm:grid"
            >
              <ArrowUpRight className="size-5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
