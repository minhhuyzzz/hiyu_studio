import { z } from "zod";
import { verifyTurnstileToken } from "./turnstile";
import { sendTelegramLead } from "./telegram";
import { sendGoogleSheetsLead } from "./google-sheets";

const VN_PHONE_REGEX = /^(0|\+?84)[0-9]{8,10}$/;

export const LeadRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ tên tối thiểu 2 ký tự.")
    .max(80, "Họ tên không vượt quá 80 ký tự."),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s.-]/g, ""))
    .refine((val) => VN_PHONE_REGEX.test(val), {
      message: "Số điện thoại / Zalo không đúng định dạng Việt Nam.",
    }),
  service: z.string().trim().min(2, "Vui lòng chọn nhóm dịch vụ quan tâm.").max(120),
  note: z.string().trim().max(1000, "Ghi chú tối đa 1000 ký tự.").optional().default(""),
  sourcePage: z.string().trim().max(200).optional().default(""),
  templateName: z.string().trim().max(160).optional().default(""),
  website: z.string().optional().default(""),
  turnstileToken: z.string().trim().optional().default(""),
});

export interface LeadRuntimeEnv {
  TURNSTILE_SECRET_KEY?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  GOOGLE_SHEETS_WEBHOOK_URL?: string;
  GOOGLE_SHEETS_WEBHOOK_SECRET?: string;
  NODE_ENV?: string;
}

export function createLeadPostHandler(deps?: {
  getEnv?: () => Promise<LeadRuntimeEnv>;
  fetchFn?: typeof fetch;
}) {
  const fetchFn = deps?.fetchFn ?? fetch;

  return async function handleLeadPost(request: Request): Promise<Response> {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return Response.json(
        { ok: false, error: "Dữ liệu gửi lên không phải JSON hợp lệ." },
        { status: 400 }
      );
    }

    const parsed = LeadRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Thông tin chưa hợp lệ.";
      return Response.json({ ok: false, error: firstIssue }, { status: 400 });
    }

    const payload = parsed.data;

    // Honeypot trap for automated bots
    if (payload.website && payload.website.trim().length > 0) {
      console.warn(
        JSON.stringify({
          event: "lead_honeypot_blocked",
          sourcePage: payload.sourcePage,
        })
      );
      return Response.json(
        { ok: false, error: "Yêu cầu không hợp lệ." },
        { status: 400 }
      );
    }

    const env = deps?.getEnv ? await deps.getEnv() : (process.env as LeadRuntimeEnv);
    const remoteIp =
      request.headers.get("CF-Connecting-IP") ||
      request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim();

    const turnstile = await verifyTurnstileToken(
      {
        token: payload.turnstileToken,
        secretKey: env.TURNSTILE_SECRET_KEY,
        remoteIp,
        isDev: (env.NODE_ENV || process.env.NODE_ENV) !== "production",
      },
      fetchFn
    );

    if (!turnstile.ok) {
      console.warn(
        JSON.stringify({
          event: "lead_turnstile_failed",
          reason: turnstile.reason,
        })
      );
      return Response.json(
        {
          ok: false,
          error: "Xác thực chống spam chưa thành công. Vui lòng thử lại.",
        },
        { status: 400 }
      );
    }

    const leadData = {
      name: payload.name,
      phone: payload.phone,
      service: payload.service,
      note: payload.note,
      sourcePage: payload.sourcePage,
      templateName: payload.templateName,
    };

    const [tgResult, sheetsResult] = await Promise.allSettled([
      sendTelegramLead(
        {
          botToken: env.TELEGRAM_BOT_TOKEN,
          chatId: env.TELEGRAM_CHAT_ID,
          lead: leadData,
        },
        fetchFn
      ),
      sendGoogleSheetsLead(
        {
          webhookUrl: env.GOOGLE_SHEETS_WEBHOOK_URL,
          webhookSecret: env.GOOGLE_SHEETS_WEBHOOK_SECRET,
          lead: leadData,
        },
        fetchFn
      ),
    ]);

    const tgOk = tgResult.status === "fulfilled";
    const sheetsOk = sheetsResult.status === "fulfilled";

    console.log(
      JSON.stringify({
        event: "lead_dispatched",
        telegramOk: tgOk,
        telegramError:
          tgResult.status === "rejected"
            ? String(tgResult.reason)
            : undefined,
        sheetsOk,
        sheetsError:
          sheetsResult.status === "rejected"
            ? String(sheetsResult.reason)
            : undefined,
        service: payload.service,
      })
    );

    if (!tgOk && !sheetsOk) {
      return Response.json(
        {
          ok: false,
          error:
            "Hệ thống tiếp nhận đang bận. Vui lòng bấm Chat Zalo để được hỗ trợ ngay lập tức.",
        },
        { status: 502 }
      );
    }

    return Response.json(
      {
        ok: true,
        message:
          "Đã nhận thông tin tư vấn thành công. Hiyu Studio sẽ liên hệ bạn qua Zalo/SĐT trong ít phút.",
      },
      { status: 200 }
    );
  };
}
