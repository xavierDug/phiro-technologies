import { Reveal } from "@/components/motion/reveal";
import { Headline } from "@/components/ui/headline";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { OCH_MOBILE_SCREENS, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** The middle phone stands taller; the outer two run off the band's bottom edge. */
const PLACE = ["translate-y-[18%]", "z-10", "translate-y-[18%]"] as const;

/**
 * The page's one OCH-blue band: three real phone captures of the demo, side
 * by side, bleeding off the bottom edge. Says "phone first" with the phones,
 * not a paragraph. Server component; one scroll reveal.
 */
export function OchMobile({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).mobile;

  return (
    <section aria-labelledby="och-mobile-title" className="mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-40">
      <div className="och-band relative isolate grid items-end gap-12 overflow-hidden rounded-[28px] bg-[var(--och-blue)] px-6 pt-14 text-white sm:px-12 sm:pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:rounded-[32px] lg:px-20 lg:pt-24">
        <div aria-hidden="true" className="och-grid absolute inset-0 -z-10" />
        <div className="lg:self-center lg:pb-24">
          <p className="eyebrow !text-white/80">{copy.eyebrow}</p>
          <h2 id="och-mobile-title" className="mt-6 max-w-[13ch] text-[clamp(2.5rem,5vw,4.5rem)]">
            <Headline title={copy.title} accent={copy.accent} onInk />
          </h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-white/85">{copy.lead}</p>
        </div>

        <Reveal className="-mb-[12%] flex items-end justify-center gap-3 sm:gap-5">
          {OCH_MOBILE_SCREENS.map((screen, i) => (
            <PhoneFrame
              key={screen.src}
              src={screen.src}
              alt={copy.screens[i]}
              width={screen.width}
              height={screen.height}
              tone="soft"
              sizes="(max-width: 640px) 30vw, (max-width: 1024px) 26vw, 256px"
              className={cn("w-[32%] max-w-[16rem]", PLACE[i])}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
