import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { LocaleProvider } from "@/components/layout/locale-provider";
import { MotionProvider } from "@/components/motion/motion-provider";
import { blogSlugMap } from "@/content/blog";
import { getDictionary } from "@/content/dictionaries";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, websiteSchema } from "@/lib/schema";
import type { Locale } from "@/lib/seo";

/**
 * Chrome for the main Phiro Technologies site, in either language.
 *
 * Both `(site)` and `fr` layouts render this, which is what keeps the two route
 * trees from drifting: there is one navbar, one footer, one place to change.
 * Partner and campaign pages (`/och-planner`) use it too and add
 * their own colours inside the page.
 *
 * The document's `lang` is set on `<html>` by `RootDocument`, one root layout
 * per locale, so nothing here needs to repeat it.
 */
export function SiteChrome({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const dict = getDictionary(locale);
  // Computed here, server-side, and handed down as data — see the doc comment
  // on blogSlugMap for why the client-side switcher must not import this itself.
  const slugMap = blogSlugMap();

  return (
    <LocaleProvider locale={locale} dict={dict} blogSlugMap={slugMap}>
      <MotionProvider>
        <JsonLd data={graph(websiteSchema(locale))} />
        <a
          href="#main"
          className="sr-only z-[80] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {locale === "fr" ? "Aller au contenu" : "Skip to content"}
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer locale={locale} />
      </MotionProvider>
    </LocaleProvider>
  );
}
