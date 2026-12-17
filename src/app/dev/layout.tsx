import "../globals.css";

import { fontVariables } from "@/lib/fonts";

/**
 * Bare document for the dev-only preview routes. The site's two root layouts
 * live in `(site)` and `fr`, so this tree needs its own.
 */
export default function DevLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={fontVariables}>
      <body className="bg-paper font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
