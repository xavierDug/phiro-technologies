'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Fixed-size design stage that scales to its container.
 *
 * Why: you design at the size where text is 13px and every number is on a 4px grid, then let the
 * Artboard scale the whole composition. Nothing reflows, so the illustration looks identical at every
 * card width. Scale never drops below `minScale`: in a narrower container the artboard is cropped
 * equally on all sides instead of shrinking the text further, so keep essential content inside the
 * safe area (fit / minScale of the artboard, e.g. 83% at a 320px card with minScale 0.8) and mark
 * satellites that live near the edges `data-optional`.
 * State is written imperatively to data-* attributes (no React re-renders):
 *   data-ready   set after the first measurement (stage is hidden until then: no unscaled flash)
 *   data-seen    latched true the first time >=20% is visible (drives one-shot entrances)
 *   data-inview  live visibility (loops pause when not "true")
 *   data-compact true while the artboard is cropped (fit scale < minScale); `data-optional` elements hide
 * The host card decides the width; the aspect-ratio reserves the box so there is no layout shift.
 */
export type ArtboardProps = {
  width: number
  height: number
  /** scale floor. Below it the artboard crops its edges (and hides `data-optional`) instead of shrinking text */
  minScale?: number
  className?: string
  /** if set, the illustration is exposed as an image with this label; otherwise it is decorative */
  label?: string
  children: ReactNode
}

export function Artboard({ width, height, minScale = 0.8, className, label, children }: ArtboardProps) {
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    const st = stage.current
    if (!el || !st) return

    const fit = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      const fit = w / width
      const scale = Math.max(fit, minScale)
      const dx = (w - width * scale) / 2
      const dy = (h - height * scale) / 2
      st.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
      el.dataset.compact = String(fit < minScale)
      el.dataset.ready = 'true'
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)

    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.inview = String(entry.isIntersecting)
        if (entry.isIntersecting) el.dataset.seen = 'true'
      },
      { threshold: 0.2 },
    )
    io.observe(el)

    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [width, height, minScale])

  return (
    <div
      ref={root}
      data-illustration
      className={className}
      style={{ aspectRatio: `${width} / ${height}`, width: '100%' }}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <div ref={stage} className="ill-stage" style={{ width, height }} aria-hidden={label ? true : undefined}>
        {children}
      </div>
    </div>
  )
}
