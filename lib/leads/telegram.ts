export interface LeadPayloadData {
  name: string;
  phone: string;
  service: string;
  note?: string;
  sourcePage?: string;
  templateName?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatVietnamTimestamp(): string {
  try {
    return new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      dateStyle: "short",
      timeStyle: "medium",
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

export async function sendTelegramLead(
  options: {
    botToken?: string;
    chatId?: string;
    lead: LeadPayloadData;
  },
  fetchFn: typeof fetch = fetch
): Promise<void> {
  const botToken = (options.botToken || "").trim();
  const chatId = (options.chatId || "").trim();

  if (!botToken || !chatId) {
    throw new Error("telegram_not_configured");
  }

  const { lead } = options;
  const lines = [
    "<b>🔔 KHÁCH HÀNG MỚI — HIYU STUDIO</b>",
    `• <b>Họ tên:</b> ${escapeHtml(lead.name)}`,
    `• <b>SĐT / Zalo:</b> <code>${escapeHtml(lead.phone)}</code>`,
    `• <b>Dịch vụ:</b> ${escapeHtml(lead.service)}`,
    lead.templateName
      ? `• <b>Mẫu quan tâm:</b> ${escapeHtml(lead.templateName)}`
      : null,
    lead.sourcePage
      ? `• <b>Trang nguồn:</b> ${escapeHtml(lead.sourcePage)}`
      : null,
    lead.note ? `• <b>Ghi chú:</b> ${escapeHtml(lead.note)}` : null,
    `• <b>Thời gian:</b> ${escapeHtml(formatVietnamTimestamp())}`,
  ].filter(Boolean);

  const res = await fetchFn(
    `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`telegram_http_${res.status}`);
  }
}
