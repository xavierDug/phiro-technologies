import { ServiceAppIllustration } from "@/components/illustrations/service-app";
import { ServiceCareIllustration } from "@/components/illustrations/service-care";
import { ServiceDesignIllustration } from "@/components/illustrations/service-design";
import { ServiceSeoIllustration } from "@/components/illustrations/service-seo";
import { ServiceWebsiteIllustration } from "@/components/illustrations/service-website";
import { SectionHeading } from "@/components/ui/headline";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { getSiteContent } from "@/content/site";
import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/seo";

/**
 * One vignette per service, keyed by the stable service index (same in both
 * locales). Decorative: the row's text already says everything they show.
 */
const ILLUSTRATIONS: Record<string, typeof ServiceWebsiteIllustration> = {
  "01": ServiceWebsiteIllustration,
  "02": ServiceDesignIllustration,
  "03": ServiceSeoIllustration,
  "04": ServiceAppIllustration,
  "05": ServiceCareIllustration,
};

function ServiceIllustration({ index, className }: { index: string; className?: string }) {
  const Illustration = ILLUSTRATIONS[index];
  return Illustration ? <Illustration className={className} /> : null;
}

/** An editorial list, not cards: the titles are what a reader scans. */
export function Services({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).sections.services;
  const { services } = getSiteContent(locale);

  return (
    <section id="services" className="scroll-mt-20 border-y border-line bg-card">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-10 sm:py-36">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          accent={copy.accent}
          description={copy.description}
        />
        <RevealGroup as="ol" className="mt-16 border-t border-line-strong">
          {services.map((service) => (
            <RevealItem
              as="li"
              key={service.index}
              className="grid gap-x-10 gap-y-3 border-b border-line-strong py-9 md:grid-cols-[60px_minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-cols-[60px_minmax(0,1fr)_minmax(0,1.1fr)_280px] lg:items-center"
            >
              <span className="eyebrow pt-2.5 lg:self-start">{service.index}</span>
              <div className="lg:self-start">
                <h3 className="text-[clamp(1.75rem,2.6vw,2.25rem)] tracking-[-0.03em]">{service.title}</h3>
                <p className="eyebrow mt-4 leading-[1.9]">
                  {service.tags[0]}
                  <br />
                  {service.tags[1]}
                </p>
              </div>
              <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted lg:self-start">{service.description}</p>
              <ServiceIllustration
                index={service.index}
                className="mt-4 max-w-[320px] md:col-start-2 lg:col-start-auto lg:mt-0 lg:max-w-none"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
