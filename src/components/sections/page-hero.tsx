import { Headline } from "@/components/ui/headline";
import { SonarGrid } from "@/components/ui/sonar-grid";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accent: string;
  description?: string;
  children?: React.ReactNode;
  /** The sonar field behind the hero, kept off the headline side. */
  sonar?: boolean;
  /** Set the headline as a poster (Work): bigger, tighter, description under it. */
  display?: boolean;
}

/**
 * Hero for interior pages. Server-rendered with CSS entrances, so the h1 is
 * painted with the first HTML.
 */
export function PageHero({ eyebrow, title, accent, description, children, sonar, display }: PageHeroProps) {
  return (
    <header className={cn(sonar && "relative isolate -mt-[4.5rem] overflow-hidden pt-[4.5rem]")}>
      {sonar && <SonarGrid area={[0.6, 0.15, 0.95, 0.7]} />}
      <div className={cn("mx-auto max-w-7xl px-5 pt-16 pb-16 sm:px-10 sm:pt-28 sm:pb-20", display && "sm:pt-32 sm:pb-24")}>
        <p className="eyebrow fade-up mb-8">{eyebrow}</p>
        <div className={cn("flex flex-wrap items-end justify-between gap-x-16 gap-y-10", display && "flex-col items-start")}>
          <h1
            className={cn(
              "fade-up",
              display
                ? "max-w-[11ch] text-[clamp(4rem,12.5vw,12.5rem)] leading-[0.86] tracking-[-0.065em]"
                : "max-w-[13ch] text-[clamp(3rem,7.4vw,6.75rem)] leading-[0.98] tracking-[-0.045em]"
            )}
            style={{ "--delay": "60ms" } as React.CSSProperties}
          >
            <Headline title={title} accent={accent} />
          </h1>
          {description && (
            <p
              className={cn("fade-up text-lg leading-relaxed text-muted", display ? "max-w-[36rem]" : "max-w-md")}
              style={{ "--delay": "160ms" } as React.CSSProperties}
            >
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </header>
  );
}
