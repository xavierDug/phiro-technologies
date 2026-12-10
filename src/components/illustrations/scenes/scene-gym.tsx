import { Backdrop, CARD, FloorShadow, GOLD_DEEP, HAIR, INK, Line, Scene, Sparkle, Sphere, paint, url } from "./scene-kit";

const ID = "gym";

/** Phone: ink frame, white screen. */
const PHONE = { x: 238, y: 52, w: 132, h: 290 };
const SCREEN = { x: PHONE.x + 7, y: PHONE.y + 7, w: PHONE.w - 14, h: PHONE.h - 14 };
/** Week strip: five days, the selected one in gold. */
const DAYS = [0, 1, 2, 3, 4];
const TODAY = 2;
/** Classes that day; one booked. */
const CLASSES = [
  { y: 154, w: 40 },
  { y: 188, w: 34 },
  { y: 222, w: 44 },
  { y: 256, w: 30 },
];
const BOOKED = 1;

/** Member pass, tilted behind the phone. */
const PASS = "rotate(-13 170 236)";
const PASS_BOX = { x: 96, y: 186, w: 150, h: 98 };

/**
 * Gyms and trainers: the class schedule on the phone, one class booked; the
 * member pass that comes with it; the stopwatch already running.
 */
export function SceneGym({ className, label }: { className?: string; label?: string }) {
  const S = SCREEN;
  const P = PASS_BOX;
  return (
    <Scene id={ID} className={className} label={label}>
      <Backdrop id={ID} cx={304} cy={200} />
      <FloorShadow id={ID} cx={304} cy={352} rx={92} ry={10} opacity={0.18} />

      {/* Member pass. */}
      <g transform={PASS}>
        <rect x={P.x} y={P.y} width={P.w} height={P.h} rx="14" style={{ fill: url(ID, "ink") }} filter={url(ID, "lift")} />
        <rect x={P.x + 0.5} y={P.y + 0.5} width={P.w - 1} height={P.h - 1} rx="13.5" fill="none" style={{ stroke: CARD }} strokeOpacity="0.12" {...HAIR} />
        <circle cx={P.x + 24} cy={P.y + 24} r="9" style={{ fill: url(ID, "gold") }} />
        <Line x={P.x + 40} y={P.y + 17} w={46} h={6} o={0.75} fill={CARD} />
        <Line x={P.x + 40} y={P.y + 28} w={28} h={4} o={0.3} fill={CARD} />
        {[0, 1, 2, 4, 5, 7, 8, 9, 11, 13, 14, 16, 17, 19, 20, 22].map((i) => (
          <rect key={i} x={P.x + 16 + i * 3.6} y={P.y + 58} width={i % 3 === 0 ? 2.4 : 1.4} height="24" style={{ fill: CARD }} opacity="0.55" />
        ))}
      </g>

      {/* Phone. */}
      <rect x={PHONE.x} y={PHONE.y} width={PHONE.w} height={PHONE.h} rx="28" style={{ fill: url(ID, "ink") }} filter={url(ID, "lift")} />
      <rect x={S.x} y={S.y} width={S.w} height={S.h} rx="22" style={{ fill: CARD }} />
      <rect x={PHONE.x + PHONE.w / 2 - 18} y={S.y + 8} width="36" height="10" rx="5" style={{ fill: INK }} />

      <Line x={S.x + 14} y={S.y + 28} w={58} h={8} o={0.78} />
      <Line x={S.x + 14} y={S.y + 42} w={36} h={4} />

      {DAYS.map((d) => {
        const x = S.x + 12 + d * 19.2;
        const today = d === TODAY;
        return (
          <g key={d}>
            <rect x={x} y={S.y + 56} width="16" height="26" rx="8" style={{ fill: today ? url(ID, "gold") : url(ID, "well") }} />
            <circle cx={x + 8} cy={S.y + 74} r="2" style={{ fill: INK }} opacity={today ? 0.7 : 0.18} />
          </g>
        );
      })}

      {CLASSES.map((c, i) => {
        const booked = i === BOOKED;
        return (
          <g key={c.y}>
            <rect
              x={S.x + 12}
              y={c.y}
              width={S.w - 24}
              height="28"
              rx="9"
              style={booked ? { fill: url(ID, "gold") } : paint(url(ID, "well"), 0.06)}
              {...HAIR}
            />
            <Line x={S.x + 21} y={c.y + 7} w={14} h={4} o={booked ? 0.5 : 0.24} />
            <Line x={S.x + 21} y={c.y + 15} w={c.w} h={5} o={booked ? 0.45 : 0.14} />
            {booked && (
              <path
                d={`M${S.x + S.w - 30} ${c.y + 14.4} L${S.x + S.w - 26.5} ${c.y + 17.6} L${S.x + S.w - 20.5} ${c.y + 11}`}
                fill="none"
                style={{ stroke: INK }}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        );
      })}

      <rect x={S.x + 12} y={S.y + S.h - 34} width={S.w - 24} height="22" rx="11" style={{ fill: url(ID, "ink") }} />
      <Line x={S.x + S.w / 2 - 20} y={S.y + S.h - 25.5} w={40} h={5} o={0.6} fill={CARD} />

      {/* Stopwatch, a quarter in. */}
      <g transform="translate(482 186)">
        <rect x="-8" y="-58" width="16" height="13" rx="3.5" style={paint(url(ID, "paper"), 0.14)} {...HAIR} />
        <g transform="rotate(45)">
          <rect x="-6" y="-54" width="12" height="10" rx="3" style={paint(url(ID, "paper"), 0.14)} {...HAIR} />
        </g>
        <circle r="44" style={{ fill: url(ID, "paper") }} filter={url(ID, "lift-sm")} />
        <circle r="43.5" style={paint("none", 0.12)} {...HAIR} />
        <circle r="34" fill="none" style={{ stroke: INK }} strokeOpacity="0.12" strokeWidth="2" />
        {[0, 90, 180, 270].map((a) => (
          <rect key={a} x="-1.2" y="-31" width="2.4" height="6" rx="1.2" transform={`rotate(${a})`} style={{ fill: INK }} opacity="0.3" />
        ))}
        <path d="M0 0 L0 -27 A27 27 0 0 1 27 0 Z" style={{ fill: url(ID, "gold") }} />
        <path d="M0 0 L0 -27" style={{ stroke: GOLD_DEEP }} strokeWidth="1.5" strokeLinecap="round" />
        <circle r="3" style={{ fill: INK }} />
      </g>

      <Sparkle x={420} y={96} size={10} />
      <Sparkle x={196} y={120} size={7} />
      <Sphere id={ID} name="s1" x={548} y={300} r={9} />
      <Sphere id={ID} name="s2" x={92} y={130} r={6} gold />
    </Scene>
  );
}
