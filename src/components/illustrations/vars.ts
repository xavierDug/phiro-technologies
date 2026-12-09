import type { CSSProperties } from 'react'

/**
 * Typed helper for CSS custom properties: <div style={vars({ '--i': 2, '--h': 155 })} />
 * Lives in its own file WITHOUT 'use client' so server components can call it.
 * (A function exported from a 'use client' module cannot be invoked from the server.)
 */
export const vars = (o: Record<string, string | number>) => o as CSSProperties
