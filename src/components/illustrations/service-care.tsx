import { Artboard } from "./artboard";
import { vars } from "./vars";

const CONTENT = {
  label: "Uptime, 30 days",
  value: "99.98%",
  /** Day index with a short incident; every other day is clean. */
  dip: 19,
  days: 30,
  updates: "3 updates applied",
  backup: "Backup 3:00",
};

/** Care after launch: a month of uptime with one blip handled, updates and nightly backups. */
export function ServiceCareIllustration({ className, label }: { className?: string; label?: string }) {
  return (
    <Artboard width={280} height={180} className={className} label={label}>
      <div className="ill-card absolute px-4 pt-3.5 pb-4" style={{ left: 20, top: 16, width: 240 }}>
        <span className="ill-label block">{CONTENT.label}</span>
        <span className="ill-metric mt-0.5 block">{CONTENT.value}</span>
        <div className="mt-3 flex items-end gap-[3px]" aria-hidden="true">
          {Array.from({ length: CONTENT.days }, (_, day) => (
            <span
              key={day}
              className="h-5 flex-1 rounded-[2px]"
              style={{
                background:
                  day === CONTENT.dip
                    ? "oklch(0.8 0.12 85)"
                    : "color-mix(in oklab, var(--ill-fg) 14%, transparent)",
              }}
            />
          ))}
        </div>
      </div>
      <div className="absolute flex gap-2" style={{ left: 20, top: 136 }}>
        <span className="ill-chip" style={vars({ "--h": 155 })}>{CONTENT.updates}</span>
        <span className="ill-chip" style={vars({ "--h": 255 })}>{CONTENT.backup}</span>
      </div>
    </Artboard>
  );
}
