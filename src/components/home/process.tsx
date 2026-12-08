import { ProcessSteps, type ProcessStepItem, type StepMedia } from "@/components/home/process-steps";
import { SectionHeading } from "@/components/ui/headline";
import { getDictionary } from "@/content/dictionaries";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/seo";

/** StepMedia without `alt`, kept per variant (a plain Omit would collapse the union). */
type MediaSpec = {
  [K in StepMedia["kind"]]: Omit<Extract<StepMedia, { kind: K }>, "alt">;
}[StepMedia["kind"]];

/**
 * What the panel shows for each step, in step order. Each one should be the
 * step's deliverable itself. Alt text comes from the dictionary.
 *
 * Each is a composed 4:3 scene: the deliverable as real UI (a document, a
 * browser, a phone) with a floating card, over a backdrop of chrome objects.
 *
 * For a looping clip use `{ kind: "video", webm, mp4, poster }`: muted,
 * plays only while its step is open, poster-only under lite motion.
 */
const STEP_MEDIA: MediaSpec[] = [
  { kind: "photo", src: "/step-scope.webp", width: 1920, height: 1440 },
  { kind: "photo", src: "/step-design.webp", width: 1920, height: 1440 },
  // PageSpeed Insights, desktop, phirotechnologies.com, Dec 8 2026.
  { kind: "photo", src: "/step-launch.webp", width: 1920, height: 1440 },
  { kind: "photo", src: "/step-partner.webp", width: 1920, height: 1440 },
];

/**
 * How we work: a vertical list of four steps beside a media panel. The
 * server resolves copy and media; `ProcessSteps` is the client island that
 * runs the autoplay.
 */
export function Process({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.process;
  const { processSteps } = getSiteContent(locale);

  const steps: ProcessStepItem[] = processSteps.map((step, i) => ({
    ...step,
    media: { ...STEP_MEDIA[i % STEP_MEDIA.length], alt: copy.images[i] ?? step.title } as StepMedia,
  }));

  return (
    <section className="mx-auto max-w-7xl px-5 py-28 sm:px-10 sm:py-36">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        accent={copy.accent}
        description={copy.description}
      />
      <div className="mt-14 lg:mt-20">
        <ProcessSteps steps={steps} youGet={copy.youGet} />
      </div>
    </section>
  );
}
