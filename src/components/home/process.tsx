import { ProcessSteps, type ProcessStepItem } from "@/components/home/process-steps";
import { SectionHeading } from "@/components/ui/headline";
import { getDictionary } from "@/content/dictionaries";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/seo";

/**
 * One real image per step, in step order. Alt text comes from the dictionary;
 * `position` is the crop focus for the portrait panel.
 */
const STEP_IMAGES = [
  { src: "/AboutUs.jpg", width: 5472, height: 3648, position: "55% 50%" },
  // Left edge, so the portrait crop keeps the site's headline whole.
  { src: "/Demo.png", width: 2276, height: 1320, position: "0% 50%" },
  { src: "/mutli-device-mock.png", width: 1264, height: 848, position: "40% 50%" },
  { src: "/ourmissionbento2.jpg", width: 3024, height: 4032, position: "50% 60%" },
] as const;

/**
 * How we work: a vertical list of four steps beside an image panel. The
 * server resolves copy and images; `ProcessSteps` is the client island that
 * runs the autoplay.
 */
export function Process({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.process;
  const { processSteps } = getSiteContent(locale);

  const steps: ProcessStepItem[] = processSteps.map((step, i) => ({
    ...step,
    image: { ...STEP_IMAGES[i % STEP_IMAGES.length], alt: copy.images[i] ?? step.title },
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
