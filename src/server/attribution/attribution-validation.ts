import type { LeadAttributionDto } from "./attribution.dto";

/**
 * Pure validation of the `attribution` object a form sends. Nothing here can
 * fail a lead: anything malformed is dropped, field by field, because a bad
 * tracking value is never worth losing an enquiry over.
 */

const MAX_PATH = 200;
/** Site paths only: no scheme, no host, no query string, no markup. */
const PATH_PATTERN = /^\/[\w\-./%]*$/;
const HOST_PATTERN = /^[a-z0-9.-]{1,100}$/;
/** UTM values are free text in the wild; keep them short and inert. */
const UTM_PATTERN = /^[\w\-. +]{1,60}$/;

function pick(value: unknown, pattern: RegExp, max = MAX_PATH): string | undefined {
    if (typeof value !== "string") return undefined;
    const trimmed = value.trim().slice(0, max);
    return pattern.test(trimmed) ? trimmed : undefined;
}

export function parseAttribution(raw: unknown): LeadAttributionDto | undefined {
    if (typeof raw !== "object" || raw === null) return undefined;
    const input = raw as Record<string, unknown>;

    const dto: LeadAttributionDto = {
        landing: pick(input.landing, PATH_PATTERN),
        page: pick(input.page, PATH_PATTERN),
        referrer: pick(typeof input.referrer === "string" ? input.referrer.toLowerCase() : undefined, HOST_PATTERN),
        utmSource: pick(input.utmSource, UTM_PATTERN),
        utmMedium: pick(input.utmMedium, UTM_PATTERN),
        utmCampaign: pick(input.utmCampaign, UTM_PATTERN),
    };

    const present = Object.fromEntries(Object.entries(dto).filter(([, v]) => v !== undefined));
    return Object.keys(present).length > 0 ? (present as LeadAttributionDto) : undefined;
}
