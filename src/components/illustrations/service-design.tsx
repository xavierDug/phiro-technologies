import { Artboard } from "./artboard";

const CONTENT = {
  specimen: "Aa",
  face: "Inter Tight 600",
  primary: "Book a slot",
  secondary: "Our work",
  swatches: ["var(--ill-surface-2)", "var(--ill-fg)", "var(--ill-accent)"],
};

/** Web design: the pieces a design system is made of — a type specimen, the palette, one button in two states. */
export function ServiceDesignIllustration({ className, label }: { className?: string; label?: string }) {
  return (
    <Artboard width={280} height={180} className={className} label={label}>
      <div className="ill-card absolute flex flex-col justify-between p-4" style={{ left: 20, top: 20, width: 116, height: 140 }}>
        <span className="font-display text-[52px] leading-none font-semibold tracking-[-0.05em]">{CONTENT.specimen}</span>
        <span className="ill-label">{CONTENT.face}</span>
      </div>

      <div className="absolute flex gap-2" style={{ left: 152, top: 28 }}>
        {CONTENT.swatches.map((color) => (
          <span
            key={color}
            className="size-8 rounded-full"
            style={{ background: color, boxShadow: "var(--ill-edge)" }}
          />
        ))}
      </div>

      <div className="absolute flex flex-col items-start gap-2" style={{ left: 152, top: 84 }}>
        <span
          className="inline-flex h-7 items-center rounded-full px-3 text-[12px] font-medium"
          style={{ background: "var(--ill-accent)", color: "var(--ill-fg)" }}
        >
          {CONTENT.primary}
        </span>
        <span
          className="inline-flex h-7 items-center rounded-full px-3 text-[12px] font-medium"
          style={{ boxShadow: "inset 0 0 0 1px var(--ill-hairline-strong)" }}
        >
          {CONTENT.secondary}
        </span>
      </div>
    </Artboard>
  );
}
