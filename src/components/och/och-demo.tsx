import { OchDemoVideo } from "@/components/och/och-demo-video";
import { ButtonLink } from "@/components/ui/button-link";
import { OCH_ANCHORS } from "@/content/navigation";
import { OCH_DEMO, getOchOffer } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";

/**
 * The proof, straight under the hero: a recording of the real demo garage
 * site Phiro built, nearly full width (Screen Studio's structure: the product
 * playing big, its chapters as the timeline underneath). The four notes are
 * those chapters. Server component; the player is the island.
 */
export function OchDemo({ locale }: { locale: Locale }) {
  const copy = getOchOffer(locale).demo;

  return (
    <section
      id={OCH_ANCHORS[locale].demo}
      aria-labelledby="och-demo-title"
      className="fade-up mx-auto w-[calc(100%-2.5rem)] pt-14 sm:w-[min(87.5vw,78.75rem)] sm:pt-16"
      style={{ "--delay": "600ms" } as React.CSSProperties}
    >
      <OchDemoVideo
        src={OCH_DEMO.video.src}
        poster={OCH_DEMO.video.poster}
        width={OCH_DEMO.video.width}
        height={OCH_DEMO.video.height}
        chapters={OCH_DEMO.chapters}
        notes={copy.notes}
        label={copy.alt}
        chaptersLabel={copy.chaptersLabel}
        play={copy.play}
        pause={copy.pause}
      />

      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line pt-7">
        <div>
          <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-faint uppercase">{copy.label}</p>
          <h2 id="och-demo-title" className="mt-1.5 text-2xl tracking-[-0.03em]">
            {copy.name}
          </h2>
        </div>
        <ButtonLink href={OCH_DEMO.url} variant="outline" size="sm" icon="up-right">
          {copy.browse}
        </ButtonLink>
      </div>
    </section>
  );
}
