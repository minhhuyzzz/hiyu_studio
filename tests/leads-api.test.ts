import { describe, expect, it, vi } from "vitest";
import { createLeadPostHandler } from "../lib/leads/handler";

const baseEnv = {
  TURNSTILE_SECRET_KEY: "test-turnstile-secret",
  TELEGRAM_BOT_TOKEN: "123456:test-bot-token",
  TELEGRAM_CHAT_ID: "-100123456",
  GOOGLE_SHEETS_WEBHOOK_URL: "https://script.google.com/macros/s/test/exec",
  GOOGLE_SHEETS_WEBHOOK_SECRET: "sheets-secret-xyz",
  NODE_ENV: "production",
};

function makeRequest(body: unknown) {
  return new Request("https://hiyustudio.com/api/leads", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "CF-Connecting-IP": "1.2.3.4",
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/leads handler", () => {
  it("returns 400 when input validation fails (invalid VN phone)", async () => {
    const handler = createLeadPostHandler({
      getEnv: async () => baseEnv,
      fetchFn: vi.fn(),
    });

    const res = await handler(
      makeRequest({
        name: "Nguyễn Văn A",
        phone: "123",
        service: "Thiết Kế Website & Landing Page",
        turnstileToken: "token-ok",
      })
    );
    expect(res.status).toBe(400);
  });

  it("rejects bot submissions when honeypot field is filled", async () => {
    const mockFetch = vi.fn();
    const handler = createLeadPostHandler({
      getEnv: async () => baseEnv,
      fetchFn: mockFetch as unknown as typeof fetch,
    });

    const res = await handler(
      makeRequest({
        name: "Spam Bot",
        phone: "0901234567",
        service: "Thiết Kế Website & Landing Page",
        website: "https://spam.example",
        turnstileToken: "token-ok",
      })
    );
    expect(res.status).toBe(400);
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("returns 400 when Turnstile verification fails", async () => {
    const mockFetch = vi.fn(async () =>
      new Response(JSON.stringify({ success: false, "error-codes": ["invalid-input-response"] }), {
        status: 200,
      })
    );

    const handler = createLeadPostHandler({
      getEnv: async () => baseEnv,
      fetchFn: mockFetch as unknown as typeof fetch,
    });

    const res = await handler(
      makeRequest({
        name: "Nguyễn Văn A",
        phone: "0777 868 762",
        service: "Mini App Đặt Lịch & Tích Điểm",
        turnstileToken: "bad-token",
      })
    );
    expect(res.status).toBe(400);
  });

  it("returns 200 when Turnstile passes and both Telegram + Google Sheets succeed", async () => {
    const mockFetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("challenges.cloudflare.com")) {
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });

    const handler = createLeadPostHandler({
      getEnv: async () => baseEnv,
      fetchFn: mockFetch as unknown as typeof fetch,
    });

    const res = await handler(
      makeRequest({
        name: "Trần Thị B",
        phone: "0777 868 762",
        service: "Dashboard Đối Soát Lãi Ròng",
        note: "Bán Shopee 500 đơn/tháng",
        sourcePage: "/lien-he",
        turnstileToken: "valid-token",
      })
    );

    expect(res.status).toBe(200);
    expect(mockFetch).toHaveBeenCalledTimes(3);
  });

  it("still returns 200 if Google Sheets fails while Telegram succeeds", async () => {
    const mockFetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("challenges.cloudflare.com")) {
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      if (url.includes("api.telegram.org")) {
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      }
      return new Response("Sheets down", { status: 500 });
    });

    const handler = createLeadPostHandler({
      getEnv: async () => baseEnv,
      fetchFn: mockFetch as unknown as typeof fetch,
    });

    const res = await handler(
      makeRequest({
        name: "Lê Văn C",
        phone: "+84 912 345 678",
        service: "Giải Pháp Google Sheets & Mini App Bot Telegram",
        turnstileToken: "valid-token",
      })
    );

    expect(res.status).toBe(200);
  });

  it("returns 502 when both Telegram and Google Sheets fail", async () => {
    const mockFetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("challenges.cloudflare.com")) {
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      return new Response("Upstream error", { status: 500 });
    });

    const handler = createLeadPostHandler({
      getEnv: async () => baseEnv,
      fetchFn: mockFetch as unknown as typeof fetch,
    });

    const res = await handler(
      makeRequest({
        name: "Phạm Thị D",
        phone: "0987654321",
        service: "Setup Sàn Thương Mại Điện Tử",
        turnstileToken: "valid-token",
      })
    );

    expect(res.status).toBe(502);
  });
});
