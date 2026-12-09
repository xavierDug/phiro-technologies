import { Artboard } from "./artboard";
import { vars } from "./vars";

const CONTENT = {
  score: 99,
  scoreLabel: "Performance",
  crumb: "dufresne-auto.ca",
  title: "Brake repair in Laval",
  lcp: "LCP 0.8 s",
};

const R = 34;
const CIRC = 2 * Math.PI * R;

/** SEO & performance: the speed score and the search listing it earns. */
export function ServiceSeoIllustration({ className, label }: { className?: string; label?: string }) {
  return (
    <Artboard width={280} height={180} className={className} label={label}>
      <div className="absolute grid place-items-center" style={{ left: 20, top: 32, width: 88, height: 88 }}>
        <svg viewBox="0 0 88 88" className="ill-fill" aria-hidden="true">
          <circle cx="44" cy="44" r={R} className="ill-ring" style={{ strokeWidth: 6, stroke: "var(--ill-hairline)" }} />
          <circle
            cx="44"
            cy="44"
            r={R}
            fill="none"
            strokeWidth={6}
            strokeLinecap="round"
            transform="rotate(-90 44 44)"
            style={{ stroke: "var(--ill-accent)" }}
            strokeDasharray={`${(CIRC * CONTENT.score) / 100} ${CIRC}`}
          />
        </svg>
        <span className="ill-metric relative">{CONTENT.score}</span>
      </div>
      <span className="ill-label absolute text-center" style={{ left: 20, top: 128, width: 88 }}>
        {CONTENT.scoreLabel}
      </span>

      <div className="ill-card absolute px-3.5 py-3" style={{ left: 124, top: 36, width: 136 }}>
        <span className="ill-label block truncate">{CONTENT.crumb}</span>
        <p className="mt-1 text-[13px] leading-4 font-semibold tracking-[-0.01em]">{CONTENT.title}</p>
        <div className="ill-skel mt-2.5" style={{ width: 104 }} />
        <div className="ill-skel mt-1.5" style={{ width: 72 }} />
      </div>
      <span className="ill-chip absolute" style={{ ...vars({ "--h": 155 }), left: 140, top: 136 }}>
        {CONTENT.lcp}
      </span>
    </Artboard>
  );
}
