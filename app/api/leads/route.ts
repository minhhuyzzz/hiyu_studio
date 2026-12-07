import { createLeadPostHandler, type LeadRuntimeEnv } from "@/lib/leads/handler";

async function readLeadEnv(): Promise<LeadRuntimeEnv> {
  try {
    const cf = await import("cloudflare:workers");
    if (cf && cf.env) {
      const e = cf.env as unknown as LeadRuntimeEnv;
      return {
        TURNSTILE_SECRET_KEY:
          e.TURNSTILE_SECRET_KEY ?? process.env.TURNSTILE_SECRET_KEY,
        TELEGRAM_BOT_TOKEN:
          e.TELEGRAM_BOT_TOKEN ?? process.env.TELEGRAM_BOT_TOKEN,
        TELEGRAM_CHAT_ID: e.TELEGRAM_CHAT_ID ?? process.env.TELEGRAM_CHAT_ID,
        GOOGLE_SHEETS_WEBHOOK_URL:
          e.GOOGLE_SHEETS_WEBHOOK_URL ?? process.env.GOOGLE_SHEETS_WEBHOOK_URL,
        GOOGLE_SHEETS_WEBHOOK_SECRET:
          e.GOOGLE_SHEETS_WEBHOOK_SECRET ??
          process.env.GOOGLE_SHEETS_WEBHOOK_SECRET,
        NODE_ENV: process.env.NODE_ENV,
      };
    }
  } catch {
    // Outside Cloudflare Workers runtime
  }
  return process.env as LeadRuntimeEnv;
}

const handlePost = createLeadPostHandler({
  getEnv: readLeadEnv,
});

export async function POST(request: Request): Promise<Response> {
  return handlePost(request);
}
