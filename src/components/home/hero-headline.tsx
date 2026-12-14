export interface HeadlineCopy {
  lines: string[];
  accentLead: string;
  accent: string;
}

/**
 * The home hero's headline, set huge in the page's language and served as
 * the real h1. Each line rises once on load (CSS, so the LCP element paints
 * without JavaScript); nothing moves after that. Server component.
 */
export function HeroHeadline({
  copy,
  badge,
  children,
}: {
  copy: HeadlineCopy;
  badge: string;
  /** Set beside the headline's last lines on wide screens, under it otherwise. */
  children?: React.ReactNode;
}) {
  const lines = [...copy.lines, null];

  return (
    <div>
      <p className="fade-up flex items-center gap-3" style={{ "--delay": "0ms" } as React.CSSProperties}>
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-gold shadow-[0_0_0_4px_rgb(245_200_67/0.22)]" />
        <span className="eyebrow">{badge}</span>
      </p>

      <div className="relative mt-10 sm:mt-12">
        <h1 className="font-display text-[clamp(2.6rem,8vw,7.5rem)] leading-[0.92] font-medium tracking-[-0.055em] whitespace-nowrap">
          {lines.map((line, i) => (
            // `.word-mask` is inline-block (unlayered CSS beats utilities), so a plain block wrapper sets the line.
            <span key={i} className="block">
              <span className="word-mask">
                <span className="word-rise" style={{ "--i": i * 2 } as React.CSSProperties}>
                  {line ?? (
                    <>
                      {copy.accentLead && `${copy.accentLead} `}
                      <span className="accent-on-ink pr-[0.04em]">{copy.accent}</span>.
                    </>
                  )}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>
        {/* From xl the longest line ends short of this column; below, it stacks. */}
        {children && (
          <div className="mt-12 sm:mt-14 xl:absolute xl:right-0 xl:bottom-0 xl:mt-0 xl:w-[20rem]">{children}</div>
        )}
      </div>
    </div>
  );
}
