import { customStepIllustrations } from "@/components/illustrations/registry";
import { BookingSection } from "@/components/offer/booking-section";
import { OfferFaq } from "@/components/offer/offer-faq";
import { OfferProcess, ProcessSteps } from "@/components/offer/offer-process";
import { JsonLd } from "@/components/seo/json-ld";
import { OFFER_ANCHORS } from "@/content/navigation";
import { OFFER_PRICES, fillPrices, getOffer } from "@/content/offer";
import { SERVICES_HUB, servicePath, type ServiceKey } from "@/content/service-paths";
import { getServices } from "@/content/services";
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from "@/lib/schema";
import type { Locale } from "@/lib/seo";

import { ServiceHero } from "./service-hero";
import { ServiceIncludes } from "./service-includes";
import { ServiceProof } from "./service-proof";
import { ServiceQuote } from "./service-quote";
import { ServiceRelated } from "./service-related";
import { PackageChapters } from "./package-chapters";
import { HubPlans, packageChapters } from "./services-hub";

/**
 * One service or industry page. Indexable counterpart of the `/websites` offer:
 * same packages, steps, FAQ and booking form, around copy written for one
 * search intent. Every section is a server component.
 */
export function ServiceView({ serviceKey, locale }: { serviceKey: ServiceKey; locale: Locale }) {
  const { chrome, pages } = getServices(locale);
  const page = pages[serviceKey];
  const path = servicePath(serviceKey, locale);
  const faq = page.faq.map((item) => ({ question: item.question, answer: fillPrices(item.answer, locale) }));
  const packaged = page.pricing.mode === "packages";
  const offer = getOffer(locale);
  const anchors = OFFER_ANCHORS[locale];

  return (
    <>
      <JsonLd
        data={graph(
          serviceSchema(
            {
              name: page.name,
              description: fillPrices(page.meta.description, locale),
              path,
              serviceType: page.name,
              lowPrice: packaged ? OFFER_PRICES.essential : undefined,
            },
            locale
          ),
          breadcrumbSchema(
            [
              { name: chrome.breadcrumbHome, path: "/" },
              { name: chrome.breadcrumbServices, path: SERVICES_HUB },
              { name: page.name, path },
            ],
            locale
          ),
          faqSchema(faq)
        )}
      />
      <ServiceHero page={page} chrome={chrome} locale={locale} />
      <ServiceIncludes includes={page.includes} />
      {page.pricing.mode === "packages" ? (
        <>
          <div className="mx-auto max-w-7xl px-5 sm:px-10">
            <div className="border-t border-line" />
          </div>
          <PackageChapters
            id={anchors.packages}
            chapters={packageChapters(locale)}
            eyebrow={offer.packages.eyebrow}
            title={offer.packages.title}
            accent={offer.packages.accent}
            terms={offer.packages.description}
            bookHref={`#${anchors.book}`}
          />
          <HubPlans locale={locale} />
        </>
      ) : (
        <ServiceQuote pricing={page.pricing} book={chrome.book} locale={locale} />
      )}
      {page.steps ? (
        <ProcessSteps
          locale={locale}
          heading={page.steps}
          description={page.steps.description}
          steps={page.steps.steps}
          icons={customStepIllustrations[serviceKey]}
        />
      ) : (
        <OfferProcess locale={locale} />
      )}
      <ServiceProof title={page.proof.title} slugs={page.proof.projects} cta={chrome.seeCaseStudy} locale={locale} />
      <OfferFaq locale={locale} items={faq} />
      <ServiceRelated keys={page.related} guideFor={serviceKey} locale={locale} />
      <BookingSection
        locale={locale}
        source={`page-${serviceKey}`}
        defaultPackage={packaged ? "standard" : serviceKey === "web-apps" ? "custom" : "unsure"}
      />
    </>
  );
}
