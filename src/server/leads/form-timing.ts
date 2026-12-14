/**
 * Fill-time check, the second layer after the honeypot. The form sends how
 * long it was open (`elapsedMs`, measured in the browser, so clock skew
 * cannot matter). A person cannot read, fill and submit a form in under a
 * few seconds; a script usually does it instantly, and a script that posts
 * to the endpoint directly sends no timing at all.
 *
 * Answered exactly like the honeypot: pretend success, send nothing.
 */
export const MIN_FILL_MS = 3000;

export function isTooFast(raw: unknown): boolean {
    if (typeof raw !== "object" || raw === null) return false;
    const elapsed = (raw as Record<string, unknown>).elapsedMs;
    // Missing or not a number: a direct POST, not our form.
    if (typeof elapsed !== "number" || !Number.isFinite(elapsed)) return true;
    return elapsed < MIN_FILL_MS;
}
