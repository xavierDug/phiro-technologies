import type { ReactNode } from "react";

import { GOLD, GOLD_DEEP, GOLD_LIGHT, INK, PANEL, PAPER, Sparkle, mix, stop } from "../scenes/scene-kit";

/**
 * Small on-page tiles for process steps (website package, web apps, SEO). 96×96, one object
 * each, soft light from the top left. Ids are prefixed per icon; each icon
 * appears once per page.
 */

function Tile({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" style={{ display: "block", width: "100%", height: "auto" }}>
      <defs>
        <linearGradient id={`${id}-tile`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" style={stop("var(--card)")} />
          <stop offset="1" style={stop(mix(PANEL, 70, PAPER))} />
        </linearGradient>
        <filter id={`${id}-drop`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.2" style={{ floodColor: INK }} floodOpacity="0.12" />
        </filter>
      </defs>
      <rect x="2" y="2" width="92" height="92" rx="22" fill={`url(#${id}-tile)`} />
      <rect x="2.5" y="2.5" width="91" height="91" rx="21.5" fill="none" style={{ stroke: INK }} strokeOpacity="0.08" />
      <rect x="3.5" y="3.5" width="89" height="89" rx="20.5" fill="none" style={{ stroke: "var(--card)" }} strokeOpacity="0.9" />
      <g filter={`url(#${id}-drop)`}>{children}</g>
    </svg>
  );
}

function GoldDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-gold`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0" style={stop(GOLD_LIGHT)} />
        <stop offset="0.6" style={stop(GOLD)} />
        <stop offset="1" style={stop(GOLD_DEEP)} />
      </linearGradient>
      <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={stop("var(--card)")} />
        <stop offset="1" style={stop(mix(PANEL, 55, "var(--card)"))} />
      </linearGradient>
    </defs>
  );
}

/** Step 1: a conversation that takes a quarter of the clock. */
export function IconCall({ className }: { className?: string }) {
  const id = "icon-call";
  // Quarter wedge, 12 o'clock to 3 o'clock, radius 13 around (48, 45).
  const wedge = "M48 45 L48 32 A13 13 0 0 1 61 45 Z";
  return (
    <Tile id={id} className={className}>
      <GoldDefs id={id} />
      <path
        d="M28 25h40a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H42l-10 8v-8h-4a8 8 0 0 1-8-8V33a8 8 0 0 1 8-8z"
        fill={`url(#${id}-paper)`}
        style={{ stroke: INK }}
        strokeOpacity="0.1"
      />
      <circle cx="48" cy="45" r="13" fill="none" style={{ stroke: INK }} strokeOpacity="0.14" strokeWidth="2" />
      <path d={wedge} fill={`url(#${id}-gold)`} />
      <circle cx="48" cy="45" r="2" style={{ fill: INK }} />
      <Sparkle x={74} y={22} size={6} fill={GOLD} />
    </Tile>
  );
}

/** Step 2: the logo, text and photos you send, checked off. */
export function IconContent({ className }: { className?: string }) {
  const id = "icon-content";
  return (
    <Tile id={id} className={className}>
      <GoldDefs id={id} />
      <rect x="27" y="22" width="36" height="46" rx="5" transform="rotate(-9 45 45)" style={{ fill: mix(PANEL, 80, INK) }} opacity="0.35" />
      <rect x="33" y="22" width="36" height="48" rx="5" fill={`url(#${id}-paper)`} style={{ stroke: INK }} strokeOpacity="0.1" />
      <rect x="38" y="27" width="26" height="18" rx="3" style={{ fill: PANEL }} />
      <circle cx="58" cy="32" r="3" fill={`url(#${id}-gold)`} />
      <path d="M38 42 L46 35 L52 40 L56 37 L64 43 V45 H38 Z" style={{ fill: mix(PANEL, 45, INK) }} />
      <rect x="38" y="50" width="22" height="3" rx="1.5" style={{ fill: INK }} opacity="0.16" />
      <rect x="38" y="57" width="15" height="3" rx="1.5" style={{ fill: INK }} opacity="0.1" />
      <circle cx="66" cy="66" r="10" fill={`url(#${id}-gold)`} />
      <path d="M61.5 66.2 L64.8 69.3 L70.5 63" fill="none" style={{ stroke: INK }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  );
}

/** Step 3: the site goes live on your domain. */
export function IconLaunch({ className }: { className?: string }) {
  const id = "icon-launch";
  return (
    <Tile id={id} className={className}>
      <GoldDefs id={id} />
      <rect x="20" y="26" width="56" height="42" rx="7" fill={`url(#${id}-paper)`} style={{ stroke: INK }} strokeOpacity="0.1" />
      <path d="M20 37 H76" style={{ stroke: INK }} strokeOpacity="0.08" />
      {[27, 32, 37].map((x) => (
        <circle key={x} cx={x} cy="31.5" r="1.6" style={{ fill: INK }} opacity="0.18" />
      ))}
      <g fill="none" style={{ stroke: GOLD_DEEP }} strokeWidth="2.2" strokeLinecap="round">
        <path d="M40.5 46.5 A10 10 0 0 0 40.5 60.5" opacity="0.45" />
        <path d="M55.5 46.5 A10 10 0 0 1 55.5 60.5" opacity="0.45" />
        <path d="M35 42 A17 17 0 0 0 35 65" opacity="0.22" />
        <path d="M61 42 A17 17 0 0 1 61 65" opacity="0.22" />
      </g>
      <circle cx="48" cy="53.5" r="5.5" fill={`url(#${id}-gold)`} />
      <Sparkle x={73} y={22} size={6} fill={GOLD} />
    </Tile>
  );
}

export const stepIcons = [IconCall, IconContent, IconLaunch];

const DASH = { fill: "none", stroke: INK, strokeOpacity: 0.3, strokeWidth: 1.3, strokeDasharray: "3 2.5" } as const;

/** Web apps, step 1: the first useful version, in gold, inside the wider plan. */
export function IconScope({ className }: { className?: string }) {
  const id = "icon-scope";
  return (
    <Tile id={id} className={className}>
      <GoldDefs id={id} />
      <rect x="20" y="24" width="56" height="46" rx="7" fill={`url(#${id}-paper)`} style={{ stroke: INK }} strokeOpacity="0.1" />
      <rect x="27" y="31" width="20" height="3.5" rx="1.75" style={{ fill: INK }} opacity="0.55" />
      <rect x="27" y="40" width="12" height="23" rx="3.5" style={DASH} />
      <rect x="43" y="40" width="26" height="11" rx="3.5" fill={`url(#${id}-gold)`} />
      <rect x="43" y="55" width="26" height="8" rx="3.5" style={DASH} />
      <Sparkle x={74} y={22} size={6} fill={GOLD} />
    </Tile>
  );
}

/** One isometric slab of the build stack, centred on (48, y). */
function Slab({ y, top, left, right }: { y: number; top: string; left: string; right: string }) {
  return (
    <g>
      <path d={`M27 ${y} L48 ${y + 11} L48 ${y + 16} L27 ${y + 5} Z`} style={{ fill: left }} />
      <path d={`M48 ${y + 11} L69 ${y} L69 ${y + 5} L48 ${y + 16} Z`} style={{ fill: right }} />
      <path d={`M48 ${y - 11} L69 ${y} L48 ${y + 11} L27 ${y} Z`} fill={top} style={{ stroke: INK }} strokeOpacity="0.08" strokeLinejoin="round" />
    </g>
  );
}

/** Web apps, step 2: built in layers, the newest one on top. */
export function IconBuild({ className }: { className?: string }) {
  const id = "icon-build";
  const side = { left: mix(PANEL, 82, INK), right: mix(PANEL, 92, INK) };
  return (
    <Tile id={id} className={className}>
      <GoldDefs id={id} />
      <Slab y={60} top={`url(#${id}-paper)`} {...side} />
      <Slab y={46} top={`url(#${id}-paper)`} {...side} />
      <Slab y={32} top={`url(#${id}-gold)`} left={GOLD_DEEP} right={mix(GOLD_DEEP, 55, GOLD)} />
      <Sparkle x={74} y={22} size={6} fill={GOLD} />
    </Tile>
  );
}

/** SEO, step 1: the page under the glass, the problem found. */
export function IconAudit({ className }: { className?: string }) {
  const id = "icon-audit";
  return (
    <Tile id={id} className={className}>
      <GoldDefs id={id} />
      <rect x="21" y="21" width="38" height="50" rx="6" fill={`url(#${id}-paper)`} style={{ stroke: INK }} strokeOpacity="0.1" />
      <rect x="27" y="29" width="20" height="3.5" rx="1.75" style={{ fill: INK }} opacity="0.55" />
      {[38, 45, 52, 59].map((y, i) => (
        <rect key={y} x="27" y={y} width={[24, 18, 22, 14][i]} height="3" rx="1.5" style={{ fill: INK }} opacity="0.14" />
      ))}
      <path d="M66.5 58.5 L74 66" style={{ stroke: INK }} strokeWidth="6" strokeLinecap="round" />
      <circle cx="58" cy="50" r="13" fill={`url(#${id}-paper)`} />
      <rect x="50" y="46.5" width="15" height="4.5" rx="2.25" fill={`url(#${id}-gold)`} />
      <rect x="50" y="54" width="9" height="3" rx="1.5" style={{ fill: INK }} opacity="0.2" />
      <circle cx="58" cy="50" r="13" fill="none" style={{ stroke: INK }} strokeOpacity="0.55" strokeWidth="3" />
    </Tile>
  );
}

/** SEO, step 2: fixes in order of impact, the biggest one done. */
export function IconFixes({ className }: { className?: string }) {
  const id = "icon-fixes";
  const rows = [
    { y: 35, w: 30 },
    { y: 47, w: 22 },
    { y: 59, w: 14 },
  ];
  return (
    <Tile id={id} className={className}>
      <GoldDefs id={id} />
      <rect x="20" y="24" width="56" height="46" rx="7" fill={`url(#${id}-paper)`} style={{ stroke: INK }} strokeOpacity="0.1" />
      {rows.map((row, i) => (
        <g key={row.y}>
          {i === 0 ? (
            <>
              <circle cx="30" cy={row.y} r="5.5" fill={`url(#${id}-gold)`} />
              <path d={`M27.4 ${row.y + 0.2} L29.3 ${row.y + 2} L32.8 ${row.y - 1.8}`} fill="none" style={{ stroke: INK }} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </>
          ) : (
            <circle cx="30" cy={row.y} r="4.5" fill="none" style={{ stroke: INK }} strokeOpacity="0.25" strokeWidth="1.3" />
          )}
          <rect x="40" y={row.y - 3} width={row.w} height="6" rx="3" style={{ fill: INK }} opacity={i === 0 ? 0.5 : 0.14} />
        </g>
      ))}
      <Sparkle x={74} y={22} size={6} fill={GOLD} />
    </Tile>
  );
}

/** SEO, step 3: searches followed over time, heading the right way. */
export function IconTracking({ className }: { className?: string }) {
  const id = "icon-tracking";
  const line = "M27 60 L36 55 L44 57 L53 46 L61 43 L69 33";
  return (
    <Tile id={id} className={className}>
      <GoldDefs id={id} />
      <rect x="20" y="24" width="56" height="46" rx="7" fill={`url(#${id}-paper)`} style={{ stroke: INK }} strokeOpacity="0.1" />
      {[38, 49, 60].map((y) => (
        <path key={y} d={`M26 ${y} H70`} style={{ stroke: INK }} strokeOpacity="0.08" strokeDasharray="2 2.5" />
      ))}
      <path d={`${line} L69 64 L27 64 Z`} fill={`url(#${id}-gold)`} opacity="0.22" />
      <path d={line} fill="none" style={{ stroke: INK }} strokeOpacity="0.6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="69" cy="33" r="4.5" fill={`url(#${id}-gold)`} style={{ stroke: "var(--card)" }} strokeWidth="2" />
    </Tile>
  );
}

/** Pages with their own steps get their own tiles, in step order. */
export const webAppStepIcons = [IconScope, IconBuild, IconLaunch];
export const seoStepIcons = [IconAudit, IconFixes, IconTracking];

/** Dev preview: every tile, in page order. */
export function StepIconsPreview() {
  const all = [IconCall, IconContent, IconLaunch, IconScope, IconBuild, IconAudit, IconFixes, IconTracking];
  return (
    <div data-icon-preview style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 32, justifyContent: "center", background: "var(--paper)", maxWidth: 560 }}>
      {all.map((Icon, i) => (
        <div key={i} style={{ width: 80 }}>
          <Icon />
        </div>
      ))}
    </div>
  );
}
