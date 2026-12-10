/**
 * Contract for where a lead came from: the first page of the visit, the page
 * the form was sent from, the external site that referred the visitor and any
 * campaign tags on the landing URL.
 *
 * Types and plain constants only, so the client capture helper
 * (`lib/attribution.ts`) and every lead validator share one shape.
 */

/** Sent by the forms as `attribution` in the JSON body. Every field optional. */
export interface LeadAttributionDto {
    /** Path of the first page of the visit, e.g. "/fr/blog/refonte-site-web-signes". */
    landing?: string;
    /** Path of the page the form was submitted from. */
    page?: string;
    /** Hostname of the external referrer, e.g. "www.google.com". Never a full URL. */
    referrer?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
}

/** Session-storage key for the first touch of the visit. */
export const ATTRIBUTION_STORAGE_KEY = "phiro:attribution";
