import { notFound } from 'next/navigation'
import { illustrations } from '@/components/illustrations/registry'

/**
 * Dev-only preview route used by scripts/shot.mjs.
 *   /dev/illustrations                      -> index of registered illustrations
 *   /dev/illustrations?name=signal-hub&w=480&theme=dark&bg=card
 * Copy to app/dev/illustrations/page.tsx (adjust the import alias if the project has no "@/").
 * Returns 404 in production builds.
 * Next 15+: searchParams is a Promise. On Next 13/14 make it a plain object and drop the await.
 */
type Params = { name?: string; w?: string; theme?: string; bg?: string; locale?: string }

export default async function Page({ searchParams }: { searchParams: Promise<Params> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { name, w, theme, bg, locale } = await searchParams
  const dark = theme === 'dark'

  if (!name) {
    return (
      <main style={{ padding: 40, fontFamily: 'system-ui' }}>
        <h1 style={{ fontSize: 16, fontWeight: 600 }}>Illustrations</h1>
        <ul>
          {Object.keys(illustrations).map((k) => (
            <li key={k}>
              <a href={`?name=${k}`}>{k}</a>
            </li>
          ))}
        </ul>
      </main>
    )
  }

  const Illustration = illustrations[name]
  if (!Illustration) notFound()
  const width = Math.max(240, Math.min(1440, Number(w) || 480))

  return (
    <div
      className={dark ? 'dark' : undefined}
      data-theme={dark ? 'dark' : 'light'}
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 48,
        background: dark ? 'oklch(0.12 0.005 260)' : 'oklch(0.93 0.003 260)',
      }}
    >
      {/* bg=card (default) mimics the host bento card; bg=none shows the illustration on the bare page */}
      <div
        style={{
          width,
          borderRadius: bg === 'none' ? 0 : 16,
          overflow: 'hidden',
          background: bg === 'none' ? 'transparent' : dark ? 'oklch(0.17 0.006 260)' : 'oklch(0.972 0.003 260)',
          boxShadow: bg === 'none' ? 'none' : dark ? '0 0 0 1px oklch(1 0 0 / 0.08)' : '0 0 0 1px oklch(0.2 0.01 260 / 0.08)',
        }}
      >
        <Illustration locale={locale === 'fr' ? 'fr' : 'en'} />
      </div>
    </div>
  )
}
