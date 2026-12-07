import type { LeadPayloadData } from "./telegram";

export async function sendGoogleSheetsLead(
  options: {
    webhookUrl?: string;
    webhookSecret?: string;
    lead: LeadPayloadData;
  },
  fetchFn: typeof fetch = fetch
): Promise<void> {
  const webhookUrl = (options.webhookUrl || "").trim();
  const webhookSecret = (options.webhookSecret || "").trim();

  if (!webhookUrl) {
    throw new Error("google_sheets_not_configured");
  }

  const res = await fetchFn(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: webhookSecret,
      timestamp: new Date().toISOString(),
      name: options.lead.name,
      phone: options.lead.phone,
      service: options.lead.service,
      sourcePage: options.lead.sourcePage || "",
      templateName: options.lead.templateName || "",
      note: options.lead.note || "",
      status: "Mới",
    }),
  });

  if (!res.ok) {
    throw new Error(`google_sheets_http_${res.status}`);
  }
}
