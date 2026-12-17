import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { AttributionCapture } from "@/components/attribution-capture";
import { JsonLd } from "@/components/seo/json-ld";
import { fontVariables } from "@/lib/fonts";
import { graph, organizationSchema } from "@/lib/schema";
import { HREFLANG, type Locale } from "@/lib/seo";

/**
 * The `<html>` / `<body>` shell, shared by both root layouts.
 *
 * English (`(site)`) and French (`fr`) are separate root layouts so each can
 * put its own `lang` on `<html>` while staying fully static. With a single
 * root layout every page shipped `lang="en-CA"`, so all French pages declared
 * `hreflang="fr-CA"` for themselves but `lang="en-CA"` on the document — the
 * mismatch site audits flag, and a mixed signal for search engines and screen
 * readers. Switching language now does a full page load (Next's rule when
 * crossing root layouts), which costs nothing noticeable here.
 */
export function RootDocument({
  locale,
  children,
}: Readonly<{
  locale: Locale;
  children: React.ReactNode;
}>) {
  return (
    <html lang={HREFLANG[locale]} data-theme="dark" className={fontVariables}>
      <body className="bg-paper font-sans text-ink antialiased">
        {/* The Organization node is locale-independent and carries a stable @id
            that article and breadcrumb nodes reference, so it belongs here.
            The WebSite node is emitted by SiteChrome instead — it declares
            inLanguage, which only the locale layout knows. */}
        <JsonLd data={graph(organizationSchema())} />
        {children}
        {/* Cookieless page views and real-visitor Core Web Vitals. Both no-op
            outside a Vercel deployment. Described on the privacy page. */}
        <AttributionCapture />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
