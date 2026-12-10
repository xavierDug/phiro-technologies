import { Backdrop, Line, GOLD_DEEP, GoldPill, HAIR, INK, Picture, Scene, Sparkle, Sphere, Window, paint, url } from "./scene-kit";

const ID = "website";

const WIN = { x: 124, y: 78, w: 356, h: 240 };
const PHONE = { x: 70, y: 196, w: 80, h: 148 };
const RING = { x: 486, y: 108 };

/** lucide "phone" handset (24×24, ISC), filled. */
const HANDSET =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";

/** Arc around the ringing badge, angles in degrees (screen y down). */
const arc = (r: number, from: number, to: number) => {
  const p = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(RING.x + r * Math.cos(a)).toFixed(1)} ${(RING.y + r * Math.sin(a)).toFixed(1)}`;
  };
  return `M${p(from)} A${r} ${r} 0 0 1 ${p(to)}`;
};

/**
 * Website design: the site itself (desktop and phone), and what it is for,
 * the phone ringing in the corner.
 */
export function SceneWebsite({ className, label }: { className?: string; label?: string }) {
  const L = WIN.x + 28;
  return (
    <Scene id={ID} className={className} label={label}>
      <Backdrop id={ID} cx={310} cy={198} />

      <Window id={ID} {...WIN}>
        <Line x={L} y={128} w={40} h={5} />
        <Line x={L} y={144} w={150} h={12} o={0.8} />
        <Line x={L} y={164} w={110} h={12} o={0.8} />
        <Line x={L} y={190} w={140} />
        <Line x={L} y={202} w={116} o={0.1} />
        <GoldPill id={ID} x={L} y={226} w={92} h={28} />
        <Picture id={ID} name="pic" x={330} y={124} w={126} h={148} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={L + 5 + i * 64} cy={292} r="5" style={{ fill: INK }} opacity="0.12" />
            <Line x={L + 16 + i * 64} y={289} w={34} h={5} o={0.1} />
          </g>
        ))}
      </Window>

      {/* The same site on a phone. */}
      <g>
        <rect x={PHONE.x} y={PHONE.y} width={PHONE.w} height={PHONE.h} rx="16" style={{ fill: url(ID, "paper") }} filter={url(ID, "lift")} />
        <rect x={PHONE.x + 0.5} y={PHONE.y + 0.5} width={PHONE.w - 1} height={PHONE.h - 1} rx="15.5" style={paint("none", 0.12)} {...HAIR} />
        <Line x={PHONE.x + 30} y={PHONE.y + 8} w={20} h={4} />
        <Picture id={ID} name="phone-pic" x={PHONE.x + 10} y={PHONE.y + 20} w={60} h={46} rx={7} />
        <Line x={PHONE.x + 10} y={PHONE.y + 76} w={52} h={7} o={0.8} />
        <Line x={PHONE.x + 10} y={PHONE.y + 87} w={38} h={7} o={0.8} />
        <Line x={PHONE.x + 10} y={PHONE.y + 102} w={56} h={4} o={0.12} />
        <GoldPill id={ID} x={PHONE.x + 10} y={PHONE.y + 114} w={46} h={18} />
      </g>

      {/* The phone ringing. */}
      <g fill="none" style={{ stroke: GOLD_DEEP }} strokeWidth="3" strokeLinecap="round">
        <path d={arc(52, -72, -18)} opacity="0.5" />
        <path d={arc(64, -70, -20)} opacity="0.24" />
      </g>
      <circle cx={RING.x} cy={RING.y} r="40" style={{ fill: url(ID, "paper") }} filter={url(ID, "lift-sm")} />
      <circle cx={RING.x} cy={RING.y} r="39.5" style={paint("none", 0.1)} {...HAIR} />
      <circle cx={RING.x} cy={RING.y} r="27" style={{ fill: url(ID, "gold") }} />
      <path d={HANDSET} transform={`translate(${RING.x - 12.6} ${RING.y - 12.6}) scale(1.05)`} style={{ fill: INK }} />

      <Sparkle x={232} y={56} size={8} />
      <Sparkle x={566} y={230} size={11} />
      <Sphere id={ID} name="s1" x={548} y={322} r={9} />
      <Sphere id={ID} name="s2" x={100} y={150} r={6} gold />
    </Scene>
  );
}
