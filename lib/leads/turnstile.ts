export interface TurnstileResult {
  ok: boolean;
  reason?: string;
}

export async function verifyTurnstileToken(
  options: {
    token: string;
    secretKey?: string;
    remoteIp?: string;
    isDev?: boolean;
  },
  fetchFn: typeof fetch = fetch
): Promise<TurnstileResult> {
  const token = (options.token || "").trim();
  const secretKey = (options.secretKey || "").trim();

  if (!secretKey) {
    if (options.isDev && token === "dev-bypass") {
      return { ok: true };
    }
    return { ok: false, reason: "missing_turnstile_secret" };
  }

  if (!token) {
    return { ok: false, reason: "missing_turnstile_token" };
  }

  try {
    const form = new URLSearchParams();
    form.set("secret", secretKey);
    form.set("response", token);
    if (options.remoteIp) {
      form.set("remoteip", options.remoteIp);
    }

    const res = await fetchFn(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: form.toString(),
      }
    );

    if (!res.ok) {
      return { ok: false, reason: `turnstile_http_${res.status}` };
    }

    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!data.success) {
      return {
        ok: false,
        reason: (data["error-codes"] || ["turnstile_rejected"]).join(","),
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      reason: err instanceof Error ? err.message : "turnstile_fetch_failed",
    };
  }
}
