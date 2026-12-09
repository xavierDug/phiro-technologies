import type { ComponentType } from "react";

import { ServiceAppIllustration } from "./service-app";
import { ServiceCareIllustration } from "./service-care";
import { ServiceDesignIllustration } from "./service-design";
import { ServiceSeoIllustration } from "./service-seo";
import { ServiceWebsiteIllustration } from "./service-website";

type Illustration = ComponentType<{ className?: string; label?: string }>;

/** name -> component. The dev preview route (app/dev/illustrations/page.tsx) renders by this key. */
export const illustrations: Record<string, Illustration> = {
  "service-website": ServiceWebsiteIllustration,
  "service-design": ServiceDesignIllustration,
  "service-seo": ServiceSeoIllustration,
  "service-app": ServiceAppIllustration,
  "service-care": ServiceCareIllustration,
};
