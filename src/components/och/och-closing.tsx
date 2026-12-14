import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { SonarGrid } from "@/components/ui/sonar-grid";
import { OCH_ANCHORS } from "@/content/navigation";
import { fillOchPrices, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/** OCH blue, lifted so the rings read on navy. */
const RING = "#4d8dff";

/**
 * Closes the page on OCH navy with the OCH logo again. The site's sonar grid
 * appears only here, centred behind the button: rings leaving a phone that
 * rings. It sleeps off screen and draws one still frame on the lite tier.
 */
export function OchClosing({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).closing;

  return (
    <section
      aria-labelledby="och-closing-title"
      className="och-band relative isolate overflow-hidden bg-[var(--och-navy)] text-center text-white"
    >
      <SonarGrid area={[0.44, 0.5, 0.56, 0.66]} variant="center" signal={RING} />
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-24 sm:px-10 sm:pt-44 sm:pb-40">
        <Image src="/och-planner-logo.png" alt="OCH Planner" width={340} height={189} className="mx-auto h-10 w-auto" />
        <h2 id="och-closing-title" className="mx-auto mt-10 max-w-[12ch] text-[clamp(3.25rem,10vw,9.5rem)] leading-[0.9] tracking-[-0.06em]">
          <Headline title={copy.title} accent={copy.accent} onInk />
        </h2>
        <div className="mt-12 flex justify-center">
          <ButtonLink href={`#${OCH_ANCHORS[locale].start}`} icon="up-right">
            {copy.cta}
          </ButtonLink>
        </div>
        <p className="mt-6 font-mono text-xs leading-relaxed text-[#b4c2dc]">
          {fillOchPrices(copy.note, locale)} · {copy.builtBy}
        </p>
      </div>
    </section>
  );
}
