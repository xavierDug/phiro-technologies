import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared vocabulary for the textless hero/cover scenes. Same language as the
 * step tiles (icons/step-icons.tsx), at scene scale: light surfaces with a 1px
 * hairline and a layered low-alpha shadow, ink for detail, gold on one or two
 * things per scene. Pure SVG, no client JS. Ids are prefixed with the scene key
 * so all six can share one page (the /services hub).
 */

export const INK = "var(--ink)";
export const PAPER = "var(--paper)";
export const PANEL = "var(--panel)";
export const CARD = "var(--card)";
export const GOLD = "var(--gold)";
export const GOLD_LIGHT = "var(--gold-hover)";
export const GOLD_DEEP = "var(--gold-deep)";

/** `color-mix` shorthand for token tints. */
export const mix = (a: string, pct: number, b: string) => `color-mix(in oklab, ${a} ${pct}%, ${b})`;

/** Gradient stop from a token. */
export const stop = (color: string, opacity?: number): CSSProperties => ({
  stopColor: color,
  ...(opacity === undefined ? {} : { stopOpacity: opacity }),
});

/** Fill plus an optional 1px ink edge, as a style object. */
export const paint = (fill: string, edge?: number): CSSProperties => ({
  fill,
  ...(edge === undefined ? {} : { stroke: INK, strokeOpacity: edge, strokeWidth: 1 }),
});

/** `url(#<id>-<name>)` for one of the scene's shared paints. */
export const url = (id: string, name: string) => `url(#${id}-${name})`;

/** Hairline: 1px at any scale. */
export const HAIR = { vectorEffect: "non-scaling-stroke" } as const;

export const SCENE_W = 640;
export const SCENE_H = 400;

/** 16:10, cropped from the centre when the host is a different shape. */
export function Scene({ id, label, className, children }: { id: string; label?: string; className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block aspect-[8/5] h-auto w-full", className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      data-scene={id}
    >
      <Paints id={id} />
      {children}
    </svg>
  );
}

/**
 * Paints every scene uses: ground, paper (raised surfaces), well (recessed
 * blocks), gold, ink (dark objects), a layered lift shadow and a floor blur.
 */
function Paints({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-ground`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0" style={stop(CARD)} />
        <stop offset="1" style={stop(mix(PANEL, 70, PAPER))} />
      </linearGradient>
      <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={stop(CARD)} />
        <stop offset="1" style={stop(mix(PANEL, 55, CARD))} />
      </linearGradient>
      <linearGradient id={`${id}-well`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={stop(mix(PANEL, 80, CARD))} />
        <stop offset="1" style={stop(PANEL)} />
      </linearGradient>
      <linearGradient id={`${id}-gold`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0" style={stop(GOLD_LIGHT)} />
        <stop offset="0.6" style={stop(GOLD)} />
        <stop offset="1" style={stop(GOLD_DEEP)} />
      </linearGradient>
      <linearGradient id={`${id}-ink`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0" style={stop(mix(PAPER, 30, INK))} />
        <stop offset="0.55" style={stop(mix(PAPER, 10, INK))} />
        <stop offset="1" style={stop(INK)} />
      </linearGradient>
      <Lift id={`${id}-lift`} x="-40%" y="-35%" width="180%" height="210%" />
      {/* Same shadow for small objects, where a tight region would clip it square. */}
      <Lift id={`${id}-lift-sm`} x="-120%" y="-100%" width="340%" height="380%" />
      <filter id={`${id}-blur`} x="-50%" y="-200%" width="200%" height="500%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      <pattern id={`${id}-dots`} width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="9" cy="9" r="1.1" style={{ fill: INK }} opacity="0.14" />
      </pattern>
    </defs>
  );
}

/** Layered lift: 0 1px 1px a.08 + 0 12px 24px a.12, from the shape's own alpha. */
function Lift({ id, x, y, width, height }: { id: string; x: string; y: string; width: string; height: string }) {
  return (
    <filter id={id} x={x} y={y} width={width} height={height} colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1" result="near-blur" />
      <feOffset in="near-blur" dy="1" result="near-off" />
      <feComponentTransfer in="near-off" result="near">
        <feFuncA type="linear" slope="0.08" />
      </feComponentTransfer>
      <feGaussianBlur in="SourceAlpha" stdDeviation="12" result="far-blur" />
      <feOffset in="far-blur" dy="12" result="far-off" />
      <feComponentTransfer in="far-off" result="far">
        <feFuncA type="linear" slope="0.12" />
      </feComponentTransfer>
      <feMerge>
        <feMergeNode in="far" />
        <feMergeNode in="near" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}

/**
 * Ground, a dotted field and hairline rings, all fading out from the focal
 * point (cx, cy) so the edges stay quiet.
 */
export function Backdrop({ id, cx, cy, rings = [156, 224] }: { id: string; cx: number; cy: number; rings?: number[] }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r="300">
          <stop offset="0.15" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-fade-mask`}>
          <rect width={SCENE_W} height={SCENE_H} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <rect width={SCENE_W} height={SCENE_H} style={{ fill: url(id, "ground") }} />
      <g mask={`url(#${id}-fade-mask)`}>
        <rect width={SCENE_W} height={SCENE_H} style={{ fill: url(id, "dots") }} />
        {rings.map((r) => (
          <circle key={r} cx={cx} cy={cy} r={r} style={paint("none", 0.09)} {...HAIR} />
        ))}
      </g>
    </>
  );
}

/** Soft contact shadow on the floor under an object. */
export function FloorShadow({ id, cx, cy, rx, ry = 10, opacity = 0.16 }: { id: string; cx: number; cy: number; rx: number; ry?: number; opacity?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} style={{ fill: INK }} opacity={opacity} filter={url(id, "blur")} />;
}

/** Four-point sparkle centred on (x, y). */
export function Sparkle({ x, y, size, fill = GOLD, opacity = 1 }: { x: number; y: number; size: number; fill?: string; opacity?: number }) {
  const s = size;
  const w = s * 0.22;
  return (
    <path
      d={`M${x} ${y - s} C${x + w * 0.4} ${y - w} ${x + w} ${y - w * 0.4} ${x + s} ${y} C${x + w} ${y + w * 0.4} ${x + w * 0.4} ${y + w} ${x} ${y + s} C${x - w * 0.4} ${y + w} ${x - w} ${y + w * 0.4} ${x - s} ${y} C${x - w} ${y - w * 0.4} ${x - w * 0.4} ${y - w} ${x} ${y - s}Z`}
      style={{ fill }}
      opacity={opacity}
    />
  );
}

/** Small lit sphere, light from the top left. `gold` for the accent one. */
export function Sphere({ id, name, x, y, r, gold = false }: { id: string; name: string; x: number; y: number; r: number; gold?: boolean }) {
  const base = gold ? GOLD_LIGHT : CARD;
  const shade = gold ? GOLD_DEEP : mix(PANEL, 82, INK);
  return (
    <>
      <defs>
        <radialGradient id={`${id}-${name}`} cx="0.34" cy="0.3" r="0.8">
          <stop offset="0" style={stop(base)} />
          <stop offset="0.55" style={stop(mix(base, 60, shade))} />
          <stop offset="1" style={stop(shade)} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} style={{ fill: url(id, name) }} />
    </>
  );
}

/** Rounded line: text, rows, anything read at a glance. `o` is ink opacity. */
export function Line({ x, y, w, h = 6, o = 0.14, fill = INK }: { x: number; y: number; w: number; h?: number; o?: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} style={{ fill }} opacity={o} />;
}

/** Browser window: raised paper, hairline, title strip with three dots. Children draw on the page. */
export function Window({ id, x, y, w, h, top = 30, children }: { id: string; x: number; y: number; w: number; h: number; top?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="16" style={{ fill: url(id, "paper") }} filter={url(id, "lift")} />
      {children}
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx="15.5" style={paint("none", 0.1)} {...HAIR} />
      <path d={`M${x} ${y + top}H${x + w}`} style={{ stroke: INK }} strokeOpacity="0.08" {...HAIR} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 18 + i * 11} cy={y + top / 2} r="3" style={{ fill: INK }} opacity="0.16" />
      ))}
    </g>
  );
}

/** Photo placeholder: recessed block, gold sun, a hill line. `name` keeps its clip id unique. */
export function Picture({ id, name, x, y, w, h, rx = 10 }: { id: string; name: string; x: number; y: number; w: number; h: number; rx?: number }) {
  const clip = `${id}-${name}`;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect x={x} y={y} width={w} height={h} rx={rx} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect x={x} y={y} width={w} height={h} style={{ fill: mix(PANEL, 75, CARD) }} />
        <circle cx={x + w * 0.72} cy={y + h * 0.3} r={Math.min(w, h) * 0.11} style={{ fill: url(id, "gold") }} />
        <path
          d={`M${x} ${y + h * 0.8} L${x + w * 0.3} ${y + h * 0.52} L${x + w * 0.52} ${y + h * 0.72} L${x + w * 0.68} ${y + h * 0.6} L${x + w} ${y + h * 0.86} V${y + h} H${x} Z`}
          style={{ fill: mix(PANEL, 50, INK) }}
          opacity="0.42"
        />
      </g>
    </g>
  );
}

/** Gold call-to-action pill with an ink arrow. */
export function GoldPill({ id, x, y, w, h = 26 }: { id: string; x: number; y: number; w: number; h?: number }) {
  const ax = x + w - h * 0.55;
  const ay = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} style={{ fill: url(id, "gold") }} />
      <Line x={x + h * 0.5} y={ay - 2.5} w={w - h * 1.45} h={5} o={0.5} />
      <path d={`M${ax - 3.5} ${ay - 4} L${ax + 0.5} ${ay} L${ax - 3.5} ${ay + 4}`} fill="none" style={{ stroke: INK }} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Gold check badge (the tiles' "done" mark), centred on (x, y). */
export function CheckBadge({ id, x, y, r = 14 }: { id: string; x: number; y: number; r?: number }) {
  const k = r / 10;
  return (
    <g filter={url(id, "lift-sm")}>
      <circle cx={x} cy={y} r={r} style={{ fill: url(id, "gold") }} />
      <path
        d={`M${x - 4.5 * k} ${y + 0.2 * k} L${x - 1.2 * k} ${y + 3.3 * k} L${x + 4.5 * k} ${y - 3 * k}`}
        fill="none"
        style={{ stroke: INK }}
        strokeWidth={Math.max(2.2, 1.8 * k)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Map pin, tip at (0, 0), body radius 23 at (0, -41). */
export const PIN_PATH = "M0 0C-6 -12 -23 -24 -23 -41A23 23 0 1 1 23 -41C23 -24 6 -12 0 0Z";
