import type { LeadAttributionDto } from "./attribution.dto";

/** Label/value rows for the notification emails. Pure formatting, no I/O. */
export function attributionRows(dto: LeadAttributionDto | undefined): Array<[string, string]> {
    if (!dto) return [["Came from", "Unknown"]];

    const rows: Array<[string, string]> = [["Came from", dto.referrer ?? "Direct / no referrer"]];
    const campaign = [
        dto.utmSource && `source=${dto.utmSource}`,
        dto.utmMedium && `medium=${dto.utmMedium}`,
        dto.utmCampaign && `campaign=${dto.utmCampaign}`,
    ].filter(Boolean);
    if (campaign.length > 0) rows.push(["Campaign", campaign.join(" · ")]);
    if (dto.landing) rows.push(["First page", dto.landing]);
    if (dto.page && dto.page !== dto.landing) rows.push(["Sent from", dto.page]);
    return rows;
}
