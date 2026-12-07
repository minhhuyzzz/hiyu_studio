/**
 * Google Apps Script Webhook for Hiyu Studio Lead CRM
 *
 * Instructions:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this script and save.
 * 3. Go to Project Settings -> Script Properties -> Add:
 *    Key: WEBHOOK_SECRET | Value: <same value as GOOGLE_SHEETS_WEBHOOK_SECRET>
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL into GOOGLE_SHEETS_WEBHOOK_URL secret in Cloudflare.
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || "{}");
    var expectedSecret =
      PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET") || "";

    if (!expectedSecret || data.secret !== expectedSecret) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Leads") || ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời gian",
        "Họ và tên",
        "SĐT / Zalo",
        "Dịch vụ quan tâm",
        "Trang nguồn",
        "Mẫu tham khảo",
        "Ghi chú",
        "Trạng thái",
      ]);
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || "",
      data.phone || "",
      data.service || "",
      data.sourcePage || "",
      data.templateName || "",
      data.note || "",
      data.status || "Mới",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
