import { Backdrop, CARD, CheckBadge, FloorShadow, GoldPill, HAIR, INK, Line, PANEL, Scene, Sparkle, Sphere, mix, paint, stop, url } from "./scene-kit";

const ID = "garage";

/** Work order: dark board, white sheet, clip on top. Tilted a little around its centre. */
const BOARD = { x: 212, y: 76, w: 176, h: 252 };
const SHEET = { x: 226, y: 94, w: 148, h: 220 };
const TILT = "rotate(-4 300 202)";
/** Checklist rows; the last one is still to do. */
const ROWS = [
  { y: 164, w: 74 },
  { y: 192, w: 90 },
  { y: 220, w: 62 },
  { y: 248, w: 80 },
];
const DONE = 3;

/** Key: ring, fob, blade. Drawn upright around (0, 0), then placed. */
const KEY = "translate(474 206) rotate(16) scale(0.86)";
/** Wrench: drawn flat around (0, 0), then placed. */
const WRENCH = "translate(124 210) rotate(-60) scale(0.84)";

/**
 * Garages: the work order the site brings in (checked off, a gold button to
 * book), the customer's key handed over, the wrench for the job.
 */
export function SceneGarage({ className, label }: { className?: string; label?: string }) {
  return (
    <Scene id={ID} className={className} label={label}>
      <defs>
        <linearGradient id={`${ID}-steel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop(CARD)} />
          <stop offset="0.5" style={stop(mix(PANEL, 88, CARD))} />
          <stop offset="1" style={stop(mix(PANEL, 70, INK))} />
        </linearGradient>
        <mask id={`${ID}-wrench-cut`} maskUnits="userSpaceOnUse" x="-120" y="-50" width="250" height="100">
          <rect x="-120" y="-50" width="250" height="100" fill="white" />
          {/* Ring end: hex socket. */}
          <path d="M-86 0 L-81 -8.7 L-71 -8.7 L-66 0 L-71 8.7 L-81 8.7 Z" fill="black" />
          {/* Open end: the jaw, angled 15°. */}
          <g transform="rotate(15 84 0)">
            <rect x="84" y="-10.5" width="40" height="21" fill="black" />
            <circle cx="84" cy="0" r="10.5" fill="black" />
          </g>
        </mask>
      </defs>

      <Backdrop id={ID} cx={300} cy={204} />
      <FloorShadow id={ID} cx={300} cy={342} rx={118} ry={11} opacity={0.18} />
      <FloorShadow id={ID} cx={486} cy={318} rx={36} ry={7} opacity={0.12} />

      {/* Wrench. */}
      <g filter={url(ID, "lift")}>
        <g transform={WRENCH} mask={`url(#${ID}-wrench-cut)`} style={{ fill: url(ID, "steel") }}>
          <rect x="-70" y="-8" width="148" height="16" rx="8" />
          <circle cx="-76" cy="0" r="20" />
          <circle cx="84" cy="0" r="24" />
        </g>
      </g>
      <g transform={WRENCH}>
        <Line x={-58} y={-3.5} w={120} h={2.5} o={0.7} fill={CARD} />
      </g>

      {/* Work order. */}
      <g transform={TILT}>
        <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx="20" style={{ fill: url(ID, "ink") }} filter={url(ID, "lift")} />
        <rect x={SHEET.x} y={SHEET.y} width={SHEET.w} height={SHEET.h} rx="10" style={paint(CARD, 0.08)} {...HAIR} />

        <Line x={SHEET.x + 14} y={SHEET.y + 26} w={70} h={8} o={0.78} />
        <Line x={SHEET.x + 14} y={SHEET.y + 41} w={44} h={4} />
        <path d={`M${SHEET.x + 14} ${SHEET.y + 58}H${SHEET.x + SHEET.w - 14}`} style={{ stroke: INK }} strokeOpacity="0.1" {...HAIR} />

        {ROWS.map((row, i) => (
          <g key={row.y}>
            {i < DONE ? (
              <>
                <rect x={SHEET.x + 14} y={row.y} width="16" height="16" rx="5" style={{ fill: url(ID, "well") }} />
                <path
                  d={`M${SHEET.x + 18} ${row.y + 8.4} L${SHEET.x + 21} ${row.y + 11.4} L${SHEET.x + 26.5} ${row.y + 5}`}
                  fill="none"
                  style={{ stroke: INK }}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <rect x={SHEET.x + 14.5} y={row.y + 0.5} width="15" height="15" rx="4.5" style={paint("none", 0.22)} {...HAIR} />
            )}
            <Line x={SHEET.x + 40} y={row.y + 5.5} w={row.w} h={5} o={i < DONE ? 0.16 : 0.1} />
          </g>
        ))}

        <GoldPill id={ID} x={SHEET.x + 14} y={SHEET.y + SHEET.h - 40} w={88} h={24} />

        {/* Clip. */}
        <rect x="262" y="62" width="76" height="30" rx="11" style={{ fill: url(ID, "steel") }} filter={url(ID, "lift-sm")} />
        <rect x="262.5" y="62.5" width="75" height="29" rx="10.5" style={paint("none", 0.14)} {...HAIR} />
        <rect x="287" y="69" width="26" height="9" rx="4.5" style={{ fill: url(ID, "ink") }} />
        <rect x="250" y="88" width="100" height="13" rx="6.5" style={paint(url(ID, "steel"), 0.14)} {...HAIR} />

        <CheckBadge id={ID} x={BOARD.x + BOARD.w - 4} y={BOARD.y + 10} r={15} />
      </g>

      {/* Key: ring behind, fob (lock, unlock, gold start), blade. */}
      <g transform={KEY}>
        <circle cx="0" cy="-86" r="21" fill="none" style={{ stroke: url(ID, "steel") }} strokeWidth="6" filter={url(ID, "lift-sm")} />
        <circle cx="0" cy="-86" r="23.5" fill="none" style={{ stroke: INK }} strokeOpacity="0.1" {...HAIR} />
        <path d="M-7 46 H7 V104 L0 116 L-7 110 Z" style={paint(url(ID, "steel"), 0.14)} filter={url(ID, "lift-sm")} {...HAIR} />
        <Line x={-1.5} y={58} w={3} h={44} o={0.16} />
        <rect x="-36" y="-64" width="72" height="116" rx="34" style={{ fill: url(ID, "ink") }} filter={url(ID, "lift")} />
        <rect x="-31" y="-59" width="62" height="106" rx="29" fill="none" style={{ stroke: CARD }} strokeOpacity="0.1" {...HAIR} />
        <circle cx="0" cy="-50" r="5" style={{ fill: mix(PANEL, 30, INK) }} />
        <circle cx="0" cy="-22" r="11" style={{ fill: mix(CARD, 16, INK) }} />
        <circle cx="0" cy="6" r="11" style={{ fill: mix(CARD, 16, INK) }} />
        <circle cx="0" cy="34" r="12" style={{ fill: url(ID, "gold") }} />
        <path d="M-3.5 -21 V-24.5 a3.5 3.5 0 0 1 7 0 V-21" fill="none" style={{ stroke: CARD }} strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="-5" y="-21" width="10" height="7" rx="2" style={{ fill: CARD }} opacity="0.5" />
        <path d="M-3.5 5 V1.5 a3.5 3.5 0 0 1 7 0" fill="none" style={{ stroke: CARD }} strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="-5" y="5" width="10" height="7" rx="2" style={{ fill: CARD }} opacity="0.5" />
      </g>

      <Sparkle x={420} y={86} size={10} />
      <Sparkle x={188} y={92} size={7} />
      <Sphere id={ID} name="s1" x={566} y={150} r={7} gold />
      <Sphere id={ID} name="s2" x={78} y={318} r={10} />
    </Scene>
  );
}
