import type { ComponentType } from "react";

import type { Locale } from "@/lib/seo";

import { StepIconsPreview, seoStepIcons, stepIcons, webAppStepIcons } from "./icons/step-icons";
import { SceneApp } from "./scenes/scene-app";
import { SceneGarage } from "./scenes/scene-garage";
import { SceneGym } from "./scenes/scene-gym";
import { SceneRedesign } from "./scenes/scene-redesign";
import { SceneSeo } from "./scenes/scene-seo";
import { SceneWebsite } from "./scenes/scene-website";
import { ServiceAppIllustration } from "./service-app";
import { ServiceCareIllustration } from "./service-care";
import { ServiceDesignIllustration } from "./service-design";
import { ServiceSeoIllustration } from "./service-seo";
import type { ServiceKey } from "@/content/service-paths";
import { ServiceWebsiteIllustration } from "./service-website";

export type Illustration = ComponentType<{ className?: string; label?: string; locale?: Locale }>;

/** name -> component. The dev preview route (app/dev/illustrations/page.tsx) renders by this key. */
export const illustrations: Record<string, Illustration> = {
  "service-website": ServiceWebsiteIllustration,
  "service-design": ServiceDesignIllustration,
  "service-seo": ServiceSeoIllustration,
  "service-app": ServiceAppIllustration,
  "service-care": ServiceCareIllustration,
  // Service page heroes and /services hub covers (textless, both locales).
  "hero-website": SceneWebsite,
  "hero-redesign": SceneRedesign,
  "hero-seo": SceneSeo,
  "hero-app": SceneApp,
  "hero-garage": SceneGarage,
  "hero-gym": SceneGym,
  "icon-steps": StepIconsPreview,
};

/** The three website-package step tiles, in order. Used by `/websites` and the package-based service pages. */
export const stepIllustrations = stepIcons;

/** Tiles for pages with their own steps, keyed by service. */
export const customStepIllustrations: Partial<Record<ServiceKey, ComponentType<{ className?: string }>[]>> = {
  "web-apps": webAppStepIcons,
  seo: seoStepIcons,
};
