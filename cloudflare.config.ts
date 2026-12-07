import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "hiyustudio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-07",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      logs: {
        enabled: true,
      },
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    // Runtime secrets (KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET,
    // KEYSTATIC_SECRET, TURNSTILE_SECRET_KEY, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID,
    // GOOGLE_SHEETS_WEBHOOK_URL, GOOGLE_SHEETS_WEBHOOK_SECRET) are managed in
    // Cloudflare Dashboard (Settings -> Variables and Secrets) so deployments are
    // not blocked before all integrations are configured.
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
