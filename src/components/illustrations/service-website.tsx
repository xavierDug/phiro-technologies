import { Artboard } from "./artboard";
import { vars } from "./vars";

const CONTENT = {
  url: "dufresne-auto.ca",
  headline: "Brakes done today.",
  cta: "Book a slot",
  booked: "Booked Thu 9:40",
};

/** Marketing websites: a client site whose one job is the booking button, and a booking arriving. */
export function ServiceWebsiteIllustration({ className, label }: { className?: string; label?: string }) {
  return (
    <Artboard width={280} height={180} className={className} label={label}>
      <div className="ill-card absolute overflow-hidden" style={{ left: 20, top: 16, width: 216, height: 144 }}>
        <div className="flex h-7 items-center gap-1.5 border-b px-3" style={{ borderColor: "var(--ill-hairline)" }}>
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-1.5 rounded-full" style={{ background: "var(--ill-hairline-strong)" }} />
          ))}
          <span className="ill-label ml-2">{CONTENT.url}</span>
        </div>
        <div className="px-4 pt-4">
          <p className="text-[15px] leading-5 font-semibold tracking-[-0.02em]">{CONTENT.headline}</p>
          <div className="ill-skel mt-2.5" style={{ width: 132 }} />
          <div className="ill-skel mt-1.5" style={{ width: 96 }} />
          <span
            className="mt-4 inline-flex h-7 items-center rounded-full px-3 text-[12px] font-medium"
            style={{ background: "var(--ill-accent)", color: "var(--ill-fg)" }}
          >
            {CONTENT.cta}
          </span>
        </div>
      </div>
      <span className="ill-chip absolute" style={{ ...vars({ "--h": 155 }), right: 12, bottom: 12 }}>
        {CONTENT.booked}
      </span>
    </Artboard>
  );
}
