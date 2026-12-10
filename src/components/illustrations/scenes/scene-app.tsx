import type { ReactNode } from "react";

import { Backdrop, Line, CARD, CheckBadge, FloorShadow, GOLD_DEEP, HAIR, INK, PANEL, Scene, Sparkle, Sphere, mix, paint, url } from "./scene-kit";

const ID = "app";

/** Slab: plan size, corner radius, thickness; vertical gap between slabs. */
const S = 140;
const R = 16;
const T = 14;
const GAP = 76;
/** Screen position of each slab's back corner, bottom slab. */
const OX = 320;
const OY = 201;

/** Isometric projection of the plan (x right-down, y left-down). */
const ISO = "matrix(0.866 0.5 -0.866 0.5 0 0)";
/** Half-width of a projected slab (its left/right extreme), at y = S / 2. */
const EDGE = 0.866 * (S - 0.586 * R);

const SIDE_LEFT = PANEL;
const SIDE_RIGHT = mix(PANEL, 82, INK);

/** Plan point -> screen offset from the slab origin. */
const project = (x: number, y: number) => ({ x: (x - y) * 0.866, y: (x + y) * 0.5 });

function SlabSides() {
  return (
    <>
      <rect transform={`translate(0 ${T}) ${ISO}`} width={S} height={S} rx={R} />
      <rect x={-EDGE} y={S / 2} width={EDGE * 2} height={T} />
    </>
  );
}

function Slab({ z, children }: { z: number; children: ReactNode }) {
  return (
    <g transform={`translate(${OX} ${OY - z})`} filter={url(ID, "lift")}>
      <g style={{ fill: SIDE_LEFT }}>
        <SlabSides />
      </g>
      <g style={{ fill: SIDE_RIGHT }} clipPath={`url(#${ID}-right)`}>
        <SlabSides />
      </g>
      <g transform={ISO}>
        <rect width={S} height={S} rx={R} style={{ fill: url(ID, "paper") }} />
        {children}
        <rect x="0.5" y="0.5" width={S - 1} height={S - 1} rx={R - 0.5} style={paint("none", 0.1)} {...HAIR} />
      </g>
    </g>
  );
}

/** Dashed gold wire from a plan point on one slab up to the next one. */
function Wire({ z, x, y }: { z: number; x: number; y: number }) {
  const p = project(x, y);
  const sx = OX + p.x;
  const sy = OY - z + p.y;
  return (
    <g>
      <path d={`M${sx} ${sy}V${sy - GAP}`} style={{ stroke: GOLD_DEEP }} strokeWidth="1.5" strokeDasharray="3 4" opacity="0.8" />
      <circle cx={sx} cy={sy} r="3.5" style={{ fill: url(ID, "gold") }} />
    </g>
  );
}

/** The logic layer: a few nodes, the gold one live. Hidden ones sit under the slab above. */
const NODES = { a: [104, 34], b: [110, 108], c: [40, 110], d: [66, 70] } as const;
const EDGES: [keyof typeof NODES, keyof typeof NODES, boolean][] = [
  ["a", "b", true],
  ["b", "c", true],
  ["d", "a", false],
  ["d", "c", false],
];

/** Booked slots on the top layer's calendar. */
const BOOKED = new Set(["1-1", "3-2", "2-4"]);

/**
 * Web apps: the three layers a custom app is made of, exploded. Data at the
 * bottom, logic in the middle, the screen people use on top, wired in gold.
 */
export function SceneApp({ className, label }: { className?: string; label?: string }) {
  return (
    <Scene id={ID} className={className} label={label}>
      <defs>
        <clipPath id={`${ID}-right`}>
          <rect x="0" y="-40" width={EDGE + 20} height={S + 80} />
        </clipPath>
        <pattern id={`${ID}-cells`} x="10" y="10" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect x="4" y="4" width="12" height="12" rx="3.5" style={{ fill: mix(PANEL, 70, INK) }} opacity="0.3" />
        </pattern>
      </defs>

      <Backdrop id={ID} cx={320} cy={200} rings={[170, 236]} />
      <FloorShadow id={ID} cx={OX} cy={OY + S - 2 + T} rx={124} ry={16} opacity={0.14} />

      {/* Data. */}
      <Slab z={0}>
        <rect x="10" y="10" width="120" height="120" style={{ fill: url(ID, "cells") }} />
      </Slab>
      <Wire z={0} x={124} y={92} />
      <Wire z={0} x={84} y={126} />

      {/* Logic. */}
      <Slab z={GAP}>
        {EDGES.map(([from, to, live]) => (
          <path
            key={from + to}
            d={`M${NODES[from].join(" ")} L${NODES[to].join(" ")}`}
            style={{ stroke: live ? GOLD_DEEP : INK }}
            strokeOpacity={live ? 0.8 : 0.2}
            strokeWidth="2"
            {...HAIR}
          />
        ))}
        {(Object.keys(NODES) as (keyof typeof NODES)[]).map((key) =>
          key === "b" ? (
            <circle key={key} cx={NODES[key][0]} cy={NODES[key][1]} r="12" style={{ fill: url(ID, "gold") }} />
          ) : (
            <circle key={key} cx={NODES[key][0]} cy={NODES[key][1]} r="8" style={paint(CARD, 0.22)} {...HAIR} />
          )
        )}
      </Slab>
      <Wire z={GAP} x={NODES.b[0]} y={NODES.b[1]} />

      {/* The screen: sidebar and a week of bookings. */}
      <Slab z={GAP * 2}>
        <rect x="14" y="14" width="26" height="112" rx="7" style={{ fill: url(ID, "well") }} />
        {[30, 46, 62].map((y) => (
          <circle key={y} cx="27" cy={y} r="3.5" style={{ fill: INK }} opacity="0.2" />
        ))}
        {[0, 1, 2, 3].flatMap((col) =>
          [0, 1, 2, 3, 4].map((row) => (
            <rect
              key={`${col}-${row}`}
              x={50 + col * 20}
              y={16 + row * 22}
              width="16"
              height="18"
              rx="4"
              style={{ fill: BOOKED.has(`${col}-${row}`) ? url(ID, "gold") : url(ID, "well") }}
            />
          ))
        )}
      </Slab>

      {/* A booking confirmed. */}
      <g>
        <rect x="474" y="112" width="118" height="58" rx="14" style={{ fill: url(ID, "paper") }} filter={url(ID, "lift")} />
        <rect x="474.5" y="112.5" width="117" height="57" rx="13.5" style={paint("none", 0.1)} {...HAIR} />
        <CheckBadge id={ID} x={502} y={141} r={13} />
        <Line x={524} y={131} w={52} h={6} o={0.7} />
        <Line x={524} y={145} w={36} h={4} />
      </g>

      <Sparkle x={470} y={262} size={10} />
      <Sparkle x={168} y={72} size={7} />
      <Sphere id={ID} name="s1" x={140} y={282} r={12} />
      <Sphere id={ID} name="s2" x={160} y={150} r={7} gold />
    </Scene>
  );
}
