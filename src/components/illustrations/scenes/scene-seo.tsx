import {
  Backdrop,
  Line,
  CARD,
  GOLD_DEEP,
  HAIR,
  INK,
  PANEL,
  PAPER,
  PIN_PATH,
  Scene,
  Sparkle,
  Sphere,
  mix,
  paint,
  stop,
  url,
} from "./scene-kit";

const ID = "seo";

/** Map card. */
const MAP = { x: 96, y: 92, w: 318, h: 212 };

/** Lens centre, glass radius, outer rim radius. */
const LX = 394;
const LY = 178;
const GLASS = 78;
const RIM = 92;

/** Montréal's street grid runs about 34° off true north. */
const GRID = -34;

/** Competitors: on the map, outside the lens, unlit. */
const OTHERS = [
  { x: 148, y: 150 },
  { x: 252, y: 124 },
  { x: 236, y: 240 },
];

/** Search results: you first, two others under. */
const RESULTS = [
  { w: 92, sub: 60 },
  { w: 74, sub: 50 },
  { w: 82, sub: 56 },
];

/** Point on a circle around the lens centre, angle in degrees (screen y down). */
const at = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(LX + r * Math.cos(a)).toFixed(1)} ${(LY + r * Math.sin(a)).toFixed(1)}`;
};

/**
 * SEO: a magnifying glass over the city map. Inside the lens, magnified, the
 * client's gold pin; outside it the competitors stay small and grey. Beside
 * the map, the results it leads to: the gold one first.
 */
export function SceneSeo({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <Scene id={ID} className={className} label={label}>
      <defs>
        <pattern
          id={`${ID}-blocks`}
          width="46"
          height="32"
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${GRID})`}
        >
          <rect
            x="4"
            y="4"
            width="38"
            height="24"
            rx="4"
            style={{ fill: mix(PANEL, 85, CARD) }}
          />
        </pattern>
        <pattern
          id={`${ID}-blocks-zoom`}
          width="46"
          height="32"
          patternUnits="userSpaceOnUse"
          patternTransform={`translate(${LX} ${LY}) scale(1.9) translate(${-LX} ${-LY}) rotate(${GRID})`}
        >
          <rect
            x="4"
            y="4"
            width="38"
            height="24"
            rx="4"
            style={{ fill: mix(PANEL, 85, CARD) }}
          />
        </pattern>
        <clipPath id={`${ID}-map-clip`}>
          <rect x={MAP.x} y={MAP.y} width={MAP.w} height={MAP.h} rx="18" />
        </clipPath>
        <clipPath id={`${ID}-glass-clip`}>
          <circle cx={LX} cy={LY} r={GLASS} />
        </clipPath>
        <linearGradient id={`${ID}-rim`} x1="0.15" y1="0.05" x2="0.85" y2="1">
          <stop offset="0" style={stop(CARD)} />
          <stop offset="1" style={stop(mix(PANEL, 80, CARD))} />
        </linearGradient>
        <linearGradient id={`${ID}-handle`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop(mix(PAPER, 32, INK))} />
          <stop offset="0.5" style={stop(mix(PAPER, 8, INK))} />
          <stop offset="1" style={stop(INK)} />
        </linearGradient>
      </defs>

      <Backdrop id={ID} cx={330} cy={192} />

      {/* Map. */}
      <rect
        x={MAP.x}
        y={MAP.y}
        width={MAP.w}
        height={MAP.h}
        rx="18"
        style={{ fill: url(ID, "paper") }}
        filter={url(ID, "lift")}
      />
      <g clipPath={`url(#${ID}-map-clip)`}>
        <rect
          x={MAP.x}
          y={MAP.y}
          width={MAP.w}
          height={MAP.h}
          style={{ fill: url(ID, "blocks") }}
        />
        <path
          d={`M${MAP.x} 300 L${MAP.x + MAP.w} 86`}
          style={{ stroke: CARD }}
          strokeWidth="9"
        />
      </g>
      <rect
        x={MAP.x + 0.5}
        y={MAP.y + 0.5}
        width={MAP.w - 1}
        height={MAP.h - 1}
        rx="17.5"
        style={paint("none", 0.1)}
        {...HAIR}
      />

      {OTHERS.map((pin) => (
        <g key={pin.x} transform={`translate(${pin.x} ${pin.y}) scale(0.5)`}>
          <ellipse
            cx="0"
            cy="1"
            rx="11"
            ry="3.5"
            style={{ fill: INK }}
            opacity="0.18"
          />
          <path d={PIN_PATH} style={{ fill: mix(PANEL, 66, INK) }} />
          <circle cx="0" cy="-41" r="8.5" style={{ fill: CARD }} />
        </g>
      ))}

      {/* Results card. */}
      <g>
        <rect
          x="60"
          y="232"
          width="156"
          height="104"
          rx="14"
          style={{ fill: url(ID, "paper") }}
          filter={url(ID, "lift")}
        />
        <rect
          x="60.5"
          y="232.5"
          width="155"
          height="103"
          rx="13.5"
          style={paint("none", 0.1)}
          {...HAIR}
        />
        {RESULTS.map((row, i) => {
          const y = 252 + i * 28;
          return (
            <g key={y}>
              <circle
                cx="82"
                cy={y + 5}
                r="7"
                style={{ fill: i === 0 ? url(ID, "gold") : INK }}
                opacity={i === 0 ? 1 : 0.12}
              />
              <Line x={98} y={y} w={row.w} h={7} o={i === 0 ? 0.78 : 0.16} />
              <Line x={98} y={y + 12} w={row.sub} h={4} o={0.1} />
            </g>
          );
        })}
      </g>

      {/* Lens shadow on the map. */}
      <circle
        cx={LX + 12}
        cy={LY + 22}
        r={RIM}
        style={{ fill: INK }}
        opacity="0.1"
        filter={url(ID, "blur")}
      />

      {/* Handle and collar, under the rim. */}
      <g filter={url(ID, "lift")}>
        <g transform={`translate(${LX} ${LY}) rotate(45)`}>
          <rect
            x="118"
            y="-13"
            width="96"
            height="26"
            rx="13"
            style={{ fill: url(ID, "handle") }}
          />
          <rect
            x="128"
            y="-8"
            width="78"
            height="3"
            rx="1.5"
            style={{ fill: CARD }}
            opacity="0.2"
          />
          <rect
            x="86"
            y="-16"
            width="36"
            height="32"
            rx="7"
            style={{ fill: url(ID, "gold") }}
          />
          <rect
            x="91"
            y="-12"
            width="3"
            height="24"
            rx="1.5"
            style={{ fill: CARD }}
            opacity="0.55"
          />
          <rect
            x="110"
            y="-16"
            width="1.5"
            height="32"
            style={{ fill: INK }}
            opacity="0.16"
          />
        </g>
      </g>

      {/* Rim. */}
      <circle
        cx={LX}
        cy={LY}
        r={RIM}
        style={{ fill: url(ID, "rim") }}
        filter={url(ID, "lift")}
      />

      {/* Glass: the magnified map and the pin. */}
      <g clipPath={`url(#${ID}-glass-clip)`}>
        <circle cx={LX} cy={LY} r={GLASS} style={{ fill: CARD }} />
        <rect
          x={LX - GLASS}
          y={LY - GLASS}
          width={GLASS * 2}
          height={GLASS * 2}
          style={{ fill: url(ID, "blocks-zoom") }}
        />
        <g transform={`translate(${LX} ${LY + 32})`}>
          <ellipse
            cx="0"
            cy="0"
            rx="42"
            ry="11.5"
            fill="none"
            style={{ stroke: GOLD_DEEP }}
            strokeWidth="1.5"
            opacity="0.4"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="25"
            ry="6.8"
            fill="none"
            style={{ stroke: GOLD_DEEP }}
            strokeWidth="1.5"
            opacity="0.75"
          />
          <ellipse
            cx="0"
            cy="0.5"
            rx="11"
            ry="3.2"
            style={{ fill: INK }}
            opacity="0.25"
          />
          <g transform="scale(1.15)">
            <path d={PIN_PATH} style={{ fill: url(ID, "gold") }} />
            <circle cx="0" cy="-41" r="8.5" style={{ fill: INK }} />
            <ellipse
              cx="-10"
              cy="-52"
              rx="4.5"
              ry="7.5"
              transform="rotate(32 -10 -52)"
              style={{ fill: CARD }}
              opacity="0.55"
            />
          </g>
        </g>
        <circle
          cx={LX}
          cy={LY}
          r={GLASS - 2}
          fill="none"
          style={{ stroke: INK }}
          strokeWidth="4"
          opacity="0.05"
        />
        <path
          d={`M${at(205, GLASS - 12)} A${GLASS - 12} ${GLASS - 12} 0 0 1 ${at(250, GLASS - 12)}`}
          fill="none"
          style={{ stroke: CARD }}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.85"
        />
        <circle
          cx={LX + (GLASS - 12) * Math.cos((262 * Math.PI) / 180)}
          cy={LY + (GLASS - 12) * Math.sin((262 * Math.PI) / 180)}
          r="3"
          style={{ fill: CARD }}
          opacity="0.85"
        />
      </g>
      <circle cx={LX} cy={LY} r={GLASS} style={paint("none", 0.12)} {...HAIR} />
      <circle
        cx={LX}
        cy={LY}
        r={RIM - 0.5}
        style={paint("none", 0.12)}
        {...HAIR}
      />

      <Sparkle x={520} y={86} size={12} />
      <Sparkle x={576} y={196} size={7} />
      <Sphere id={ID} name="s1" x={584} y={298} r={10} />
      <Sphere id={ID} name="s2" x={72} y={132} r={6} gold />
    </Scene>
  );
}
