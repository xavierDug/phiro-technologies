import { OchSteps } from "@/components/och/och-steps";
import { SectionHeading } from "@/components/ui/headline";
import { getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/** Four steps on the left, a drawing of the open one on the right. */
export function OchProcess({ locale }: { locale: Locale }) {
  const offer = getOchOffer(locale);
  const copy = offer.process;
  const form = offer.start.form;

  return (
    <section aria-labelledby="och-process-title" className="mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-40">
      <SectionHeading id="och-process-title" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} />
      <OchSteps steps={copy.steps} visual={copy.visual} fields={[form.business, form.phone, form.email]} />
    </section>
  );
}
