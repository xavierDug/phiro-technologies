import { Artboard } from "./artboard";
import { vars } from "./vars";

type Row = { initials: string; name: string; status: string; hue?: number };

const CONTENT: { title: string; when: string; rows: Row[] } = {
  title: "Members",
  when: "Today",
  rows: [
    { initials: "JT", name: "J. Tremblay", status: "Active", hue: 155 },
    { initials: "MR", name: "M. Roy", status: "Payment failed", hue: 85 },
    { initials: "SC", name: "S. Côté", status: "In at 6:42" },
  ],
};

/** Web apps & SaaS: the member list a gym runs on instead of a spreadsheet. */
export function ServiceAppIllustration({ className, label }: { className?: string; label?: string }) {
  return (
    <Artboard width={280} height={180} className={className} label={label}>
      <div className="ill-card absolute overflow-hidden" style={{ left: 20, top: 16, width: 240, height: 148 }}>
        <div className="flex h-9 items-center justify-between px-3.5">
          <span className="text-[13px] font-semibold tracking-[-0.01em]">{CONTENT.title}</span>
          <span className="ill-label">{CONTENT.when}</span>
        </div>
        {CONTENT.rows.map((row) => (
          <div
            key={row.initials}
            className="flex h-9 items-center gap-2.5 border-t px-3.5"
            style={{ borderColor: "var(--ill-hairline)" }}
          >
            <span
              className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold"
              style={{ background: "var(--ill-surface-2)", boxShadow: "var(--ill-edge)" }}
            >
              {row.initials}
            </span>
            <span className="text-[12px] font-medium">{row.name}</span>
            {row.hue ? (
              <span className="ill-chip ml-auto" style={{ ...vars({ "--h": row.hue }), height: 22, padding: "0 9px", fontSize: 11 }}>
                {row.status}
              </span>
            ) : (
              <span className="ill-label ml-auto">{row.status}</span>
            )}
          </div>
        ))}
      </div>
    </Artboard>
  );
}
