import { SiteChrome } from "@/components/layout/site-chrome";

/**
 * English site. French lives under `src/app/fr` with its own layout so it can
 * carry a different dictionary and `lang`. Partner pages such as
 * /och-planner live here too and bring their partner's colours inside the
 * page, under Phiro's navbar and footer.
 */
export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteChrome locale="en">{children}</SiteChrome>;
}
