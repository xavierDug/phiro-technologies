import "../globals.css";

import { RootDocument } from "@/components/layout/root-document";
import { SiteChrome } from "@/components/layout/site-chrome";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

/**
 * Root layout for the English site. French lives under `src/app/fr` with its
 * own root layout so `<html lang>` matches each page's language. Partner pages
 * such as /och-planner live here too and bring their partner's colours inside
 * the page, under Phiro's navbar and footer.
 */
export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootDocument locale="en">
      <SiteChrome locale="en">{children}</SiteChrome>
    </RootDocument>
  );
}
