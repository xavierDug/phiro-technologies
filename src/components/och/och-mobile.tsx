import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/headline";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { OCH_MOBILE_SCREENS, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/** Fan placement per phone: outer two tilt away and sit lower, behind the centre. */
const FAN = [
  "z-0 -mr-6 w-[clamp(8.5rem,20vw,15.5rem)] translate-y-6 -rotate-6 sm:-mr-10 sm:translate-y-10",
  "z-10 w-[clamp(10.5rem,23vw,17.5rem)]",
  "z-0 -ml-6 w-[clamp(8.5rem,20vw,15.5rem)] translate-y-6 rotate-6 sm:-ml-10 sm:translate-y-10",
] as const;

/**
 * Three real phone captures of the demo garage site, fanned. A visual pause
 * between the desktop demo and pricing that says "phone first" without a
 * paragraph. Server component; one scroll reveal.
 */
export function OchMobile({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).mobile;

  return (
    <section aria-labelledby="och-mobile-title" className="mt-28 overflow-hidden bg-panel sm:mt-36">
      <div className="mx-auto max-w-7xl px-5 pt-24 pb-20 sm:px-10 sm:pt-32 sm:pb-28">
        <SectionHeading
          id="och-mobile-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          accent={copy.accent}
          description={copy.lead}
        />
        <Reveal className="mt-14 flex items-end justify-center sm:mt-20">
          {OCH_MOBILE_SCREENS.map((screen, i) => (
            <PhoneFrame
              key={screen.src}
              src={screen.src}
              alt={copy.screens[i]}
              width={screen.width}
              height={screen.height}
              sizes="(max-width: 640px) 45vw, 280px"
              className={FAN[i]}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
