import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Overridable so a production build can run while `next dev` holds a lock on
   * the default `.next` directory on Windows:
   *   NEXT_DIST_DIR=.next-build npm run build
   */
  distDir: process.env.NEXT_DIST_DIR ?? ".next",

  /**
   * English and French are separate root layouts (so each page's `<html lang>`
   * matches its hreflang), which leaves no single root layout for unmatched
   * URLs. `app/global-not-found.tsx` renders those 404s with its own document.
   */
  experimental: {
    globalNotFound: true,
  },

  images: {
    // AVIF first, WebP as the fallback. Both are markedly smaller than the
    // source PNGs in /public, and image weight is what decides LCP here.
    formats: ["image/avif", "image/webp"],
  },

  /**
   * Baseline security headers on every response. HSTS is sent by Vercel on
   * the custom domain. No CSP yet: Next's inline bootstrap scripts need
   * nonces, which would make every page dynamic; revisit with measurement.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },

  /**
   * Retired posts. Permanent, to the blog index rather than a 404, so links
   * and any index equity they earned land on the closest live page.
   */
  async redirects() {
    return [
      { source: "/blog/why-your-agency-website-doesnt-rank", destination: "/blog", permanent: true },
      { source: "/fr/blog/pourquoi-votre-site-agence-ne-se-classe-pas", destination: "/fr/blog", permanent: true },
    ];
  },

  // NOTE: the apex -> www redirect is issued by Vercel at the domain level,
  // before a request ever reaches Next, so it cannot be configured here.
  // It is set to permanent (308) in the Vercel dashboard: Project -> Settings ->
  // Domains.
};

export default nextConfig;
