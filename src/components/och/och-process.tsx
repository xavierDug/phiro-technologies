import { OchSteps } from "@/components/och/och-steps";
import { SectionHeading } from "@/components/ui/headline";
import { OCH_DEMO, OCH_MOBILE_SCREENS, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/** Four steps on the left, a drawing of the open one on the right. */
export function OchProcess({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).process;

  return (
    <section aria-labelledby="och-process-title" className="mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-40">
      <SectionHeading id="och-process-title" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} />
      <OchSteps
        steps={copy.steps}
        visual={copy.visual}
        draftShot={{ src: OCH_DEMO.image, width: OCH_DEMO.width, height: OCH_DEMO.height }}
        phoneShot={OCH_MOBILE_SCREENS[1]}
      />
    </section>
  );
}
