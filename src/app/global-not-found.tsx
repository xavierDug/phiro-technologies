import "./globals.css";

import type { Metadata } from "next";

import { RootDocument } from "@/components/layout/root-document";
import { SiteChrome } from "@/components/layout/site-chrome";
import { NotFoundView } from "@/components/pages/not-found-view";

export const metadata: Metadata = {
  title: "Page not found — Phiro Technologies",
  robots: { index: false, follow: true },
};

/**
 * 404 for URLs that match no route. The site has two root layouts (English and
 * French), so there is no single root layout for Next to render a not-found
 * page in; this file brings its own document and chrome. `notFound()` calls
 * inside a route still use `(site)/not-found.tsx` or `fr/not-found.tsx`.
 */
export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <SiteChrome locale="en">
        <NotFoundView locale="en" />
      </SiteChrome>
    </RootDocument>
  );
}
