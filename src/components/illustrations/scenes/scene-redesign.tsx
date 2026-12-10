import { Backdrop, Line, CARD, GoldPill, HAIR, INK, PANEL, Picture, Scene, Sparkle, Sphere, Window, mix, url } from "./scene-kit";

const ID = "redesign";

const WIN = { x: 110, y: 76, w: 420, h: 244 };
const TOP = WIN.y + 30;
const BOTTOM = WIN.y + WIN.h;
/** Where the before/after slider sits. */
const SPLIT = 322;

/** The old site's crowded copy, sharp-cornered. */
const OLD_LINES = [176, 168, 176, 150, 124];

/**
 * Redesign: one page, before and after. Left of the slider the old site (grey,
 * cramped, a broken image); right of it the new one, with room to breathe.
 */
export function SceneRedesign({ className, label }: { className?: string; label?: string }) {
  const N = SPLIT + 18;
  return (
    <Scene id={ID} className={className} label={label}>
      <defs>
        <clipPath id={`${ID}-page`}>
          <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} rx="16" />
        </clipPath>
        <clipPath id={`${ID}-before`}>
          <rect x={WIN.x} y={TOP} width={SPLIT - WIN.x} height={BOTTOM - TOP} />
        </clipPath>
        <clipPath id={`${ID}-after`}>
          <rect x={SPLIT} y={TOP} width={WIN.x + WIN.w - SPLIT} height={BOTTOM - TOP} />
        </clipPath>
      </defs>

      <Backdrop id={ID} cx={320} cy={198} />

      <Window id={ID} {...WIN}>
        <g clipPath={`url(#${ID}-page)`}>
          {/* Before. */}
          <g clipPath={`url(#${ID}-before)`}>
            <rect x={WIN.x} y={TOP} width={WIN.w} height={BOTTOM - TOP} style={{ fill: mix(PANEL, 70, CARD) }} />
            <rect x={WIN.x} y={TOP} width={WIN.w} height="22" style={{ fill: mix(PANEL, 82, INK) }} />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={132 + i * 30} y={TOP + 9} width="22" height="4" style={{ fill: CARD }} opacity="0.8" />
            ))}
            <rect x="128" y="140" width="176" height="56" rx="2" style={{ fill: mix(PANEL, 88, INK) }} />
            <rect x="196" y="149" width="40" height="38" style={{ fill: "none", stroke: INK }} strokeOpacity="0.22" {...HAIR} />
            <path d="M196 149 L236 187 M236 149 L196 187" style={{ stroke: INK }} strokeOpacity="0.22" {...HAIR} />
            {OLD_LINES.map((w, i) => (
              <rect key={i} x="128" y={208 + i * 9} width={w} height="4" rx="0.5" style={{ fill: INK }} opacity="0.2" />
            ))}
            <rect x="128" y="260" width="70" height="20" rx="2" style={{ fill: mix(PANEL, 80, INK) }} />
            <rect x="140" y="268" width="46" height="4" style={{ fill: CARD }} opacity="0.85" />
            <rect x="214" y="262" width="62" height="16" style={{ fill: "none", stroke: INK }} strokeOpacity="0.22" strokeDasharray="2 2" {...HAIR} />
          </g>

          {/* After. */}
          <g clipPath={`url(#${ID}-after)`}>
            <rect x={WIN.x} y={TOP} width={WIN.w} height={BOTTOM - TOP} style={{ fill: CARD }} />
            <Picture id={ID} name="pic" x={N} y={124} w={172} h={84} />
            <Line x={N} y={224} w={132} h={11} o={0.8} />
            <Line x={N} y={242} w={96} h={11} o={0.8} />
            <Line x={N} y={264} w={150} h={5} />
            <GoldPill id={ID} x={N} y={280} w={82} h={26} />
          </g>
        </g>

        {/* The slider. */}
        <rect x={SPLIT - 2} y={TOP} width="4" height={BOTTOM - TOP} style={{ fill: CARD }} />
        <path d={`M${SPLIT - 2} ${TOP}V${BOTTOM}M${SPLIT + 2} ${TOP}V${BOTTOM}`} style={{ stroke: INK }} strokeOpacity="0.1" {...HAIR} />
      </Window>

      <g filter={url(ID, "lift-sm")}>
        <circle cx={SPLIT} cy="214" r="22" style={{ fill: url(ID, "gold") }} />
      </g>
      <path
        d={`M${SPLIT - 6} 208 L${SPLIT - 12} 214 L${SPLIT - 6} 220 M${SPLIT + 6} 208 L${SPLIT + 12} 214 L${SPLIT + 6} 220`}
        fill="none"
        style={{ stroke: INK }}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <Sparkle x={556} y={92} size={12} />
      <Sparkle x={576} y={132} size={6} />
      <Sphere id={ID} name="s1" x={80} y={290} r={10} />
      <Sphere id={ID} name="s2" x={86} y={124} r={6} gold />
    </Scene>
  );
}
