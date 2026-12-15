import { Reveal } from "@/components/motion/reveal";
import { Headline } from "@/components/ui/headline";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { OCH_MOBILE_SCREENS, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * The middle phone stands tall; the outer two drop and run off the band's
 * bottom edge (the section clips them). Translate only, so the stagger costs
 * no layout.
 */
const DROP = ["translate-y-[40%]", "translate-y-[6%]", "translate-y-[40%]"] as const;

/**
 * The page's one OCH-blue band, full width: three real phone captures of the
 * demo, staggered and bleeding off the bottom. Says "phone first" with the
 * phones, not a paragraph. Server component; one scroll reveal.
 */
export function OchMobile({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).mobile;

  return (
    <section
      aria-labelledby="och-mobile-title"
      className="och-band relative isolate mt-28 overflow-hidden bg-[var(--och-blue)] pt-24 text-white sm:mt-40 sm:pt-32 lg:pt-38"
    >
      <div aria-hidden="true" className="och-grid absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-7xl items-end gap-14 px-5 sm:px-10 lg:grid-cols-[1fr_1.05fr]">
        <div className="lg:self-center lg:pb-38">
          <p className="eyebrow !text-white/80">{copy.eyebrow}</p>
          <h2 id="och-mobile-title" className="mt-6 max-w-[13ch] text-[clamp(2.5rem,5vw,4.5rem)]">
            <Headline title={copy.title} accent={copy.accent} onInk />
          </h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-white/85">{copy.lead}</p>
        </div>

        <Reveal className="flex items-end justify-center gap-3 sm:gap-6 lg:justify-end">
          {OCH_MOBILE_SCREENS.map((screen, i) => (
            <div key={screen.src} className={cn("w-[30%] max-w-56 lg:w-[15.5vw]", DROP[i])}>
              <PhoneFrame
                src={screen.src}
                alt={copy.screens[i]}
                width={screen.width}
                height={screen.height}
                tone="soft"
                notch={false}
                sizes="(max-width: 1024px) 30vw, 224px"
                className="shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_50px_90px_-30px_rgb(0_8_40/0.75)] transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-2 motion-reduce:transition-none"
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
