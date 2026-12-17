import "../globals.css";

import { RootDocument } from "@/components/layout/root-document";
import { SiteChrome } from "@/components/layout/site-chrome";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

export const metadata = rootMetadata("fr");
export const viewport = rootViewport;

/**
 * Root layout for the French site. Mirrors `(site)/layout.tsx` with a different
 * locale, so `<html lang="fr-CA">` matches the page's own hreflang — the
 * chrome, and every section under it, resolves its copy from the dictionary
 * this sets.
 */
export default function FrenchLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootDocument locale="fr">
      <SiteChrome locale="fr">{children}</SiteChrome>
    </RootDocument>
  );
}
