import { ATTRIBUTION_STORAGE_KEY, type LeadAttributionDto } from "@/server/attribution/attribution.dto";

/**
 * Client-side first-touch capture for lead attribution.
 *
 * Stored in sessionStorage (cleared when the tab closes), never a cookie, and
 * only sent to us inside a form the visitor chooses to submit. Described on the
 * privacy page.
 */

type FirstTouch = Omit<LeadAttributionDto, "page">;

function externalReferrerHost(): string | undefined {
    if (!document.referrer) return undefined;
    try {
        const host = new URL(document.referrer).hostname;
        return host && host !== window.location.hostname ? host : undefined;
    } catch {
        return undefined;
    }
}

/** Records the first page of the visit, once per tab. Safe to call on every navigation. */
export function captureFirstTouch(): void {
    try {
        if (sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY)) return;
        const params = new URLSearchParams(window.location.search);
        const touch: FirstTouch = {
            landing: window.location.pathname,
            referrer: externalReferrerHost(),
            utmSource: params.get("utm_source") ?? undefined,
            utmMedium: params.get("utm_medium") ?? undefined,
            utmCampaign: params.get("utm_campaign") ?? undefined,
        };
        sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(touch));
    } catch {
        // Storage disabled (private mode, policy): attribution is a nice-to-have.
    }
}

/** What a form sends as `attribution`. Falls back to the current page alone. */
export function readAttribution(): LeadAttributionDto {
    let touch: FirstTouch = {};
    try {
        touch = JSON.parse(sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY) ?? "{}") as FirstTouch;
    } catch {
        // Ignore: unreadable storage just means no first-touch data.
    }
    return { ...touch, page: window.location.pathname };
}
